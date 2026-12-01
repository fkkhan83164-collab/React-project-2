import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-[75vh] shrink-0 overflow-hidden relative w-[300px] rounded-[2rem]'>
        <img 
            className='h-full w-full object-cover absolute inset-0 z-0' 
            src={props.img}
            alt="card background" 
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-0'></div>
        <RightCardContent id={props.id} tag={props.tag} />
    </div>
  )
}

export default RightCard