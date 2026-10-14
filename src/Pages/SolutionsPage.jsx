import React from 'react'
import SolutionsPageSection from '../components/Solutionspage Components/SolutionsPageSection'
import SolutionsHeader from '../components/Solutionspage Components/SolutionsHeader'
import SolutionsCards from '../components/Solutionspage Components/SolutionsCards'
import OurSolutionsHeader from '../components/Solutionspage Components/OurSolutionsHeader'
import OurSolutionsCards from '../components/Solutionspage Components/OurSolutionsCards'
import HowItWorksHeader from '../components/Solutionspage Components/HowItWorksHeader'
import HowItWorksProcess from '../components/Solutionspage Components/HowItWorksProcess'
import FinalCta from '../components/Solutionspage Components/FinalCta'

const SolutionsPage = () => {
  return (
    <div>
      <SolutionsPageSection />
      <SolutionsHeader />
      <SolutionsCards />
      <OurSolutionsHeader />
      <OurSolutionsCards />
      <HowItWorksHeader />
      <HowItWorksProcess />
      <FinalCta />
    </div>
  )
}

export default SolutionsPage
