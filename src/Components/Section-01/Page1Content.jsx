import React from 'react'
import { LeftContent } from './LeftContent'
import { RightContent } from './RightContent'

export const Page1Content = (props) => {
  return (
    <div className='p-10 pb-0 px-12 flex items-stretch justify-between gap-10 h-[80vh]'>
      <div className='w-[45%] flex flex-col'>
        <LeftContent/>
      </div>
      <div className='w-[55%]'>
        <RightContent user={props.user}/>
      </div>
    </div>
  )
}