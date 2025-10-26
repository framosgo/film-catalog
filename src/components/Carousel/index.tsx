type CarouselProps = {
  title: string
  onClickItem: (id: string) => void
}

export const Carousel = ({ title, onClickItem }: CarouselProps) => {
  const items = Array.from({ length: 5 }, (_, i) => (
    <div
      key={i}
      className="carousel-item"
      onClick={() => onClickItem(i.toString())}
      style={{
        minWidth: '150px',
        height: '100px',
        margin: '0 10px',
        backgroundColor: '#ccc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
      }}
    >
      Item {i + 1}
    </div>
  ))

  return (
    <div className="carousel">
      <h2>{title}</h2>
      <div>{items}</div>
    </div>
  )
}
