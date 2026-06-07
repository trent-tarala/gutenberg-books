import { useRef, useState } from 'react'
import { LayoutGroup, motion, useInView } from 'framer-motion'
import LazyVideo from './LazyVideo'
import { useDevelopmentModal } from '../context/DevelopmentModalContext'

const GRID_COLS = 4
const GRID_ROWS = 4

const BOOK_VIDEOS = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_143803_f635b644-d959-4f16-9d29-cedaeb5c6de0.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_115139_0fc6bd3d-3631-4d26-ab9b-28293887dcc9.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4',
]

const PLACEHOLDER_BOOKS = [
  { title: 'Pride and Prejudice', author: 'Jane Austen' },
  { title: 'Moby-Dick', author: 'Herman Melville' },
  { title: 'Frankenstein', author: 'Mary Shelley' },
  { title: 'Dracula', author: 'Bram Stoker' },
  { title: 'The Odyssey', author: 'Homer' },
  { title: 'Alice in Wonderland', author: 'Lewis Carroll' },
  { title: 'The Republic', author: 'Plato' },
  { title: 'Jane Eyre', author: 'Charlotte Brontë' },
  { title: 'The Art of War', author: 'Sun Tzu' },
  { title: 'Great Expectations', author: 'Charles Dickens' },
  { title: 'The Time Machine', author: 'H. G. Wells' },
  { title: 'Don Quixote', author: 'Miguel de Cervantes' },
  { title: 'Crime and Punishment', author: 'Fyodor Dostoevsky' },
  { title: 'The Iliad', author: 'Homer' },
  { title: 'Treasure Island', author: 'Robert Louis Stevenson' },
  { title: 'Walden', author: 'Henry David Thoreau' },
]

const books = Array.from({ length: 16 }, (_, index) => ({
  id: index,
  video: BOOK_VIDEOS[index % BOOK_VIDEOS.length],
  title: PLACEHOLDER_BOOKS[index].title,
  author: PLACEHOLDER_BOOKS[index].author,
}))

function getFallDelay(index: number) {
  const row = Math.floor(index / GRID_COLS)
  const col = index % GRID_COLS
  return row * 0.2 + col * 0.07
}

function getAnchor(index: number) {
  const row = Math.floor(index / GRID_COLS)
  const col = index % GRID_COLS
  return {
    row: Math.min(row, GRID_ROWS - 2),
    col: Math.min(col, GRID_COLS - 2),
  }
}

function getOccupiedIndices(anchorRow: number, anchorCol: number) {
  return [
    anchorRow * GRID_COLS + anchorCol,
    anchorRow * GRID_COLS + anchorCol + 1,
    (anchorRow + 1) * GRID_COLS + anchorCol,
    (anchorRow + 1) * GRID_COLS + anchorCol + 1,
  ]
}

function getFreeCells(anchorRow: number, anchorCol: number) {
  const occupied = new Set(getOccupiedIndices(anchorRow, anchorCol))
  const free: { row: number; col: number }[] = []

  for (let row = 0; row < GRID_ROWS; row += 1) {
    for (let col = 0; col < GRID_COLS; col += 1) {
      const index = row * GRID_COLS + col
      if (!occupied.has(index)) {
        free.push({ row, col })
      }
    }
  }

  return free
}

function isHidden(index: number, hoveredIndex: number | null) {
  if (hoveredIndex === null) return false

  const anchor = getAnchor(hoveredIndex)
  const occupied = getOccupiedIndices(anchor.row, anchor.col)

  return occupied.includes(index) && index !== hoveredIndex
}

type Placement = {
  row: number
  col: number
  rowSpan: number
  colSpan: number
}

function getPlacement(index: number, hoveredIndex: number | null): Placement | null {
  if (isHidden(index, hoveredIndex)) return null

  if (hoveredIndex === null) {
    return {
      row: Math.floor(index / GRID_COLS),
      col: index % GRID_COLS,
      rowSpan: 1,
      colSpan: 1,
    }
  }

  if (index === hoveredIndex) {
    const anchor = getAnchor(hoveredIndex)
    return { row: anchor.row, col: anchor.col, rowSpan: 2, colSpan: 2 }
  }

  const anchor = getAnchor(hoveredIndex)
  const freeCells = getFreeCells(anchor.row, anchor.col)
  const visibleOthers = books
    .map((book) => book.id)
    .filter((bookIndex) => !isHidden(bookIndex, hoveredIndex) && bookIndex !== hoveredIndex)
  const slot = visibleOthers.indexOf(index)

  if (slot === -1 || !freeCells[slot]) return null

  return {
    row: freeCells[slot].row,
    col: freeCells[slot].col,
    rowSpan: 1,
    colSpan: 1,
  }
}

export default function BookGrid() {
  const { openModal } = useDevelopmentModal()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div ref={ref}>
      <LayoutGroup>
      <div
        className="mt-16 hidden aspect-[2/3] w-full grid-cols-4 grid-rows-4 gap-4 md:mt-20 md:grid md:gap-5"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {books.map((book, index) => {
          const placement = getPlacement(index, hoveredIndex)
          if (!placement) return null

          const isExpanded = hoveredIndex === index

          return (
            <motion.button
              key={book.id}
              type="button"
              layout
              onClick={openModal}
              onMouseEnter={() => setHoveredIndex(index)}
              initial={{ opacity: 0, y: -32 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: -32 }
              }
              transition={{
                opacity: { duration: 0.5, delay: getFallDelay(index), ease: [0.22, 1, 0.36, 1] },
                y: { duration: 0.5, delay: getFallDelay(index), ease: [0.22, 1, 0.36, 1] },
                layout: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
              }}
              style={{
                gridColumn: `${placement.col + 1} / span ${placement.colSpan}`,
                gridRow: `${placement.row + 1} / span ${placement.rowSpan}`,
              }}
              className="liquid-glass group cursor-pointer overflow-hidden rounded-2xl"
            >
              <div className="relative h-full min-h-0 w-full overflow-hidden bg-white/5">
                <LazyVideo
                  className={`h-full w-full object-cover transition-transform duration-700 ${
                    isExpanded ? 'scale-100' : 'group-hover:scale-105'
                  }`}
                  src={book.video}
                  rootMargin="120px 0px"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-300 ${
                    isExpanded
                      ? 'from-black/85 via-black/30 to-transparent opacity-100'
                      : 'from-black/50 via-transparent to-transparent opacity-80 group-hover:opacity-100'
                  }`}
                />

                <motion.div
                  initial={false}
                  animate={{
                    opacity: isExpanded ? 1 : 0,
                    y: isExpanded ? 0 : 12,
                  }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute inset-x-0 bottom-0 p-4 text-left md:p-5"
                >
                  <p className="text-sm font-medium tracking-tight text-white md:text-base">
                    {book.title}
                  </p>
                  <p className="mt-1 text-xs text-white/55 md:text-sm">{book.author}</p>
                </motion.div>
              </div>
            </motion.button>
          )
        })}
      </div>
      </LayoutGroup>

      <div className="mt-16 grid grid-cols-2 gap-4 md:hidden md:mt-20">
        {books.map((book, index) => (
          <motion.button
            key={`mobile-${book.id}`}
            type="button"
            onClick={openModal}
            initial={{ opacity: 0, y: -24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
            transition={{
              duration: 0.5,
              delay: getFallDelay(index),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="liquid-glass cursor-pointer overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[2/3] overflow-hidden bg-white/5">
              <LazyVideo
                className="h-full w-full object-cover"
                src={book.video}
                rootMargin="120px 0px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
