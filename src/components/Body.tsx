import { roboto } from '@/app/layout';
import Table from './Table';

const Body = () => {
  return (
    <div className="w-[1440px] flex flex-col items-start p-[16px]">
      <h1
        className={`text-black font-semibold ${roboto.variable} text-[24px] p-5`}
      >
        Список счётчиков
      </h1>
      <Table maxHeight="500px" />
    </div>
  );
};

export default Body;
