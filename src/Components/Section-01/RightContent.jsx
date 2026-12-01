import RightCard from './RightCard'

export const RightContent = (props) => {
  return (
    <div id='right' className='h-full overflow-x-auto flex flex-nowrap gap-4 w-full pb-4'>
      {props.user.map(function(elem, idx){
        return (
            <RightCard 
                key={idx} 
                img={elem.img} 
                tag={elem.tag} 
                id={idx} 
            />
        )
      })}
    </div>
  )
}