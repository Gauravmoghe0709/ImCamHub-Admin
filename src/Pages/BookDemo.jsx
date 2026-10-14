import React from 'react'
import BookDemoPageSection from '../components/BookDemopage Component/BookDemoPageSection'
import WhatToExpectSection from '../components/BookDemopage Component/WhatToExpectSection'
import WhatHappensNextSection from '../components/BookDemopage Component/WhatHappensNextSection'
import TestimonialSection from '../components/BookDemopage Component/TestimonialSection'

const BookDemo = () => {
  return (
    <div className="space-y-0">
      <div className="bg-white">
        <BookDemoPageSection />
      </div>
      <div className="bg-white">
        <WhatToExpectSection />
      </div>
      <div className="bg-white">
        <WhatHappensNextSection />
      </div>
      <div className="bg-white">
        <TestimonialSection />
      </div>
    </div>
  )
}

export default BookDemo