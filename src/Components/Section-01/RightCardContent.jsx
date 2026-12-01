import React from 'react'
import { MoveRight } from 'lucide-react'

const RightCardContent = (props) => {
  return (
    <div className='absolute inset-0 p-6 flex flex-col justify-between text-white z-10'>
            <div className='w-10 h-10 bg-white text-black rounded-full flex items-center justify-center font-bold text-lg'>
              {props.id + 1}
            </div>
            
            <div>
                <p className='text-[15px] font-medium leading-relaxed mb-6'>
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Explicabo, facere tempore illo est tempora beatae.
                </p>
                
                <div className='flex items-center justify-between'>
                    <button className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition'>
                        {props.tag}
                    </button>
                    <button className='bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition'>
                        <MoveRight size={20}/>
                    </button>
                </div>
            </div>
    </div>
  )
}

export default RightCardContent