import { flow, types } from 'mobx-state-tree';

export const MeterStore = types
  .model('MeterStore', {
    areas: types.array(types.frozen()),
    meters: types.array(types.frozen()),
    addresses: types.map(types.frozen()),
    loading: types.optional(types.boolean, false),
    page: types.optional(types.number, 1),
    limit: types.optional(types.number, 20),
    totalCount: types.optional(types.number, 0),
  })

  .views((self) => ({
    get enrichedMeters() {
      return self.meters.map((meter: any) => {
        const area = self.addresses.get(meter.area.id);

        return {
          ...meter,
          address: area?.house?.address ?? '—',
          areaNumber: area?.number ?? '—',
        };
      });
    },
  }))

  .actions((self) => ({
    fetchAreas: flow(function* () {
      self.loading = true;

      try {
        const response = yield fetch(
          'https://showroom.eis24.me/c300/api/v4/test/areas/'
        );

        const data = yield response.json();

        self.areas = data.results;
        console.log(data.results.length);
      } catch (error) {
        console.error(error);
      } finally {
        self.loading = false;
      }
    }),
    fetchMeters: flow(function* (page: number) {
      self.loading = true;
      const offset = (page - 1) * self.limit;

      try {
        const response = yield fetch(
          `https://showroom.eis24.me/c300/api/v4/test/meters/?limit=${self.limit}&offset=${offset}`
        );

        const data = yield response.json();
        self.meters = data.results;
        self.totalCount = data.count;
        self.page = page;

        const areaIds = (data.results as { area: { id: string } }[]).map(
          (meter) => meter.area.id
        );
        yield (self as any).fetchAreasByIds(areaIds);
      } catch (error) {
        console.error(error);
      } finally {
        self.loading = false;
      }
    }),
    fetchAreasByIds: flow(function* (ids: string[]) {
      try {
        const uniqueIds = [...new Set(ids)];

        const unknownIds = uniqueIds.filter((id) => !self.addresses.has(id));

        if (unknownIds.length === 0) {
          return;
        }

        const params = unknownIds.map((id) => `id__in=${id}`).join('&');

        const response = yield fetch(
          `https://showroom.eis24.me/c300/api/v4/test/areas/?${params}`
        );

        const data = yield response.json();

        data.results.forEach((area: any) => {
          self.addresses.set(area.id, area);
        });
      } catch (error) {
        console.error(error);
      }
    }),
    removeMeter: flow(function* (id: string) {
      try {
        yield fetch(`https://showroom.eis24.me/c300/api/v4/test/meters/${id}/`);

        self.meters.remove(self.meters.find((m: any) => m.id === id));

        self.totalCount -= 1;

        const need = self.limit - self.meters.length;

        if (need > 0) {
          const offset = (self.page - 1) * self.limit + self.meters.length;

          const response = yield fetch(
            `https://showroom.eis24.me/c300/api/v4/test/meters/?limit=${need}&offset=${offset}`
          );

          const data = yield response.json();

          self.meters.push(...data.results);
        }
      } catch (e) {
        console.error(e);
      }
    }),
  }));

export const meterStore = MeterStore.create({
  areas: [],
  meters: [],
  addresses: {},
  loading: false,
  page: 1,
  limit: 20,
  totalCount: 0,
});
