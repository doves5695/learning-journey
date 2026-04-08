
const CardTitle = ({title}: {title: string}) => {
  return (
    <div className='mb-4'>
        <h2 className='text-white text-2xl pb-2'>{title}</h2>
        <div className="h-0.5 w-7 bg-yellow-500 rounded-xl" />
    </div>
  )
}

export default CardTitle