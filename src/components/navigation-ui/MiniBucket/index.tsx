import { FC, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';


//jotai
import atoms from "@/app/_providers/jotai";
import { useAtom } from "jotai";

//components
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared-ui/Popover";
import IncreaseDecrease from '@/components/shared-ui/IncreaseDecrease'
import { BucketIcon } from '@/icons';

interface Props {
  price?: string
};

const Index: FC<Props> = ({ price }) => {
  const [selectedItems, setSelectedItems] = useAtom(atoms.selectedItems)

  const router = useRouter()

  const clear = () => setSelectedItems([])

  const handleToBucket = () => router.push('/bucket');
  return (
    <Popover>
      <PopoverTrigger asChild className='right-50'>
        <button className="h-12 flex items-center space-x-1.5 bg-primary rounded-[16px] px-4 py-2.5">
          <BucketIcon />
          <p className='font-medium'>{price ?? 2000}TMT</p>
        </button>
      </PopoverTrigger>
      <PopoverContent isCover={true} className="min-w-[448px] px-6 py-8 rounded-[16px] shadow-2xl top-[50%] ml-[-200px] z-[51]">
        <div className=''>
            <div className='flex justify-between mb-5'>
              <h5 className='text-2xl font-medium'>Корзина</h5>
            <button onClick={clear} type="button" className='text-text-4 font-base font-medium border-b border-[transparent] hover:border-text-4 h-7'>
                очистить
              </button>
            </div>
            <div className='perfect-scrollbar space-y-6 h-96'>
              {selectedItems.map((item) => (
                <div key={item.id} className='flex items-center space-x-3'>
                  <div className='w-16 h-16 rounded-xl overflow-hidden relative -mb-[1px]'>
                    <Image src="/images/6.jpg" fill={true} alt="hello world" objectFit='cover' />
                  </div>
                  <div className='flex flex-1 items-center border-b border-gray-2 break-all h-full space-x-3'>
                    <div className='flex-1 '>
                      <p className='text-sm line-clamp-2 font-medium mb-1'>{item.description}</p>
                      <div>
                        <p className='font-medium text-sm text-text-2'>{item.price}TMT • <span className='text-text-4'>{item.gramm}gr</span></p>
                      </div>
                    </div>
                    <IncreaseDecrease count='2' className='max-w-24' />
                  </div>

                </div>
              ))}
              {!selectedItems.length && (
                <div className='text-center py-2 rounded-md bg-gray-2'>
                  <p className='text-sm font-medium'>Вы еще ничего не добавляли</p>
                </div>
              )}
            </div>
          <button onClick={handleToBucket} type="button" className='flex justify-between px-[18px] py-2.5 rounded-[14px] w-full bg-primary hover:bg-accent mt-6 text-xl '>
              <p className=''>Все верно </p>
              <p className='font-medium'>2215TMT</p>
          </button>
        </div>
      </PopoverContent>
    </Popover>
  )
};
export default Index