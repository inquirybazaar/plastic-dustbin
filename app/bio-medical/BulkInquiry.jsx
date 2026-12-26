import BioWasteBins from '@/components/bio/BioWasteBins'
import BulkCTA from '@/components/bio/BulkCTA'
import BulkEnquiry from '@/components/bio/BulkEnquiry'
import CustomBioMedicalBins from '@/components/bio/CustomBioMedicalBins'
import Hero from '@/components/bio/Hero'
import ProductsSection from '@/components/bio/ProductsSection'
import StatsSection from '@/components/bio/StatsSection'
import TestimonialsModern from '@/components/bio/TestimonialsModern'
import WhyChoose from '@/components/bio/WhyChoose'
import WhyChoose2 from '@/components/bio/WhyChoose2'
import Certificates from '@/components/Landingpage/Certificates'
import FooterInquiry from '@/components/Landingpage/FooterInquiry'
import AdvertisingMarquee from '@/app/inquiry/AdvertisingMarquee'
import React from 'react'
import Whowework from '@/components/home/Whowework'
import Header2 from '@/components/home/Header2'

export default function BulkInquiry() {
  return (
    <>
    <AdvertisingMarquee />
    <Header2 isSticky />
<div className="[&>section]:!mt-0">
  <Hero />
</div>
    <Whowework/>
    <StatsSection/>
    <Certificates/>
    <BioWasteBins/>
    <ProductsSection/>
    <CustomBioMedicalBins/>
    <WhyChoose/>
    <BulkEnquiry/>
    <WhyChoose2/>
    <TestimonialsModern/>
    <BulkCTA/>
    <FooterInquiry />
    </>
  )
}
