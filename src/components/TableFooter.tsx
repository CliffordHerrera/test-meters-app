import { meterStore } from '@/stores/MeterStore';

export const totalPages = Math.ceil(meterStore.totalCount / meterStore.limit);

const TableFooter = () => {
  const getPagination = (current: number, total: number) => {
    const delta = 1;

    const range: (number | '...')[] = [];

    const left = current - delta;
    const right = current + delta;

    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || (i >= left && i <= right)) {
        range.push(i);
      }
    }

    const result: (number | '...')[] = [];
    let prev: number | null = null;

    for (const page of range) {
      if (typeof page === 'number') {
        if (prev !== null && page - prev > 1) {
          result.push('...');
        }
        result.push(page);
        prev = page;
      }
    }
    return result;
  };
  return (
    <div className="h-[48px] w-[1408px] bg-white rounded border-t border-gray-200 flex items-center justify-end px-4 gap-1">
      {getPagination(meterStore.page, totalPages).map((p, idx) => {
        if (p === '...') {
          return (
            <span key={`dots-${idx}`} className="px-2 text-gray-400">
              ...
            </span>
          );
        }

        return (
          <button
            key={`page-${p}`}
            onClick={() => {
              if (typeof p !== 'number') return;
              meterStore.fetchMeters(p);
            }}
            className={`w-8 h-8 border text-sm rounded ${
              meterStore.page === p
                ? 'bg-black text-white'
                : 'bg-white hover:bg-gray-100'
            }`}
          >
            {p}
          </button>
        );
      })}
    </div>
  );
};

export default TableFooter;
