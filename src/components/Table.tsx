'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Button from '@/ui-kit/DeleteButton';
import { meterStore } from '@/stores/MeterStore';
import { observer } from 'mobx-react-lite';
import type { Column, TableProps } from '@/types/types';
import TableFooter, { totalPages } from './TableFooter';

const Table: React.FC<TableProps> = ({ className = '' }) => {
  const [isRowHovered, setIsRowHovered] = useState<number | null>(null);
  const data = meterStore.enrichedMeters.map((meter: any, index: number) => ({
    id: meter.id,

    number: index + 1,

    type: meter._type[0],

    installation_date: new Date(meter.installation_date).toLocaleDateString(
      'ru-RU'
    ),

    is_automatic: meter.is_automatic === true ? 'Да' : 'Нет',

    initial_values: meter.initial_values?.[0] ?? '—',

    address: meter.address,

    description: meter.description,
  }));

  useEffect(() => {
    const load = async () => {
      await meterStore.fetchMeters(1);
    };

    load();
  }, []);
  const columns: Column[] = [
    { key: 'number', label: '№', width: 'w-16' },
    {
      key: 'type',
      label: 'Тип',
      width: 'min-w-[150px]',
      render: (value: React.ReactNode) => (
        <div className="flex items-center gap-2">
          <Image
            src={
              value === 'HotWaterAreaMeter'
                ? '/CountersIco/GWS.png'
                : '/CountersIco/HVS.png'
            }
            alt="meter"
            width={10}
            height={14}
          />
          <span>{value === 'HotWaterAreaMeter' ? 'ГВС' : 'ХВС'}</span>
        </div>
      ),
    },
    {
      key: 'installation_date',
      label: 'Дата установки',
      width: 'min-w-[200px]',
    },
    { key: 'is_automatic', label: 'Автоматический', width: 'min-w-[150px]' },
    { key: 'initial_values', label: 'Текущие показания', width: 'w-32' },
    { key: 'address', label: 'Адрес', width: 'w-24' },
    { key: 'description', label: 'Примечание', width: 'w-32' },
  ];

  return (
    <>
      <div
        className={`relative overflow-auto border border-gray-200 rounded-lg ${className}`}
        style={{ height: '944px' }}
      >
        <table className="w-full border-collapse min-w-[1395px]">
          <thead className="sticky top-0 z-10 bg-gray-100">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200 whitespace-nowrap ${col.width || ''}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className={`${rowIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100 transition-colors`}
                onMouseEnter={() => setIsRowHovered(rowIdx)}
                onMouseLeave={() => {
                  setIsRowHovered(null);
                }}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-4 py-2 text-sm text-gray-600 border-b border-gray-100 whitespace-nowrap"
                  >
                    {col.render ? (
                      col.render(row[col.key], row)
                    ) : col.key === 'description' ? (
                      <Button
                        onClick={() => meterStore.removeMeter(row.id)}
                        isRowHovered={isRowHovered === rowIdx}
                      />
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {data.length === 0 && (
          <div className="text-center py-8 text-gray-400">Нет данных</div>
        )}
      </div>

      {totalPages > 1 && <TableFooter />}
    </>
  );
};

export default observer(Table);
