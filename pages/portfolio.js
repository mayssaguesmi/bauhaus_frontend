// import Image from 'next/image'
import SectiontwoService from '@/components/SectiontwoService';
import Navbar from '../components/Navbar'
// import { MantineProvider } from '@mantine/core';

// import HeroSection from '../components/HeroSection'
// 

import 'typeface-titillium-web';
import 'typeface-raleway';


import HeroSectionPortfolio from "@/components/HeroSectionPortfilio";
import SectionthreeService from '@/components/SectiontthreeService';
import Sectiontfive from '@/components/sectionfive';
import Sectiontfor from '@/components/sectionfor';
import Footer from '@/components/footer';
import SectionsixService from '@/components/sectionsixservice';
import Sectionseven from '@/components/sectionseven';
import SectionTwoPortfolio from '@/components/SectionTwoPortfolio';
import SectionthreePortfolio from '@/components/SectionthreePortfolio';
import SectionforPortfolio from '@/components/SectionforPortfolio';
//  import { MyFooter } from '@/components/footer';

 export default function portfolio() {
   return (
     <main className="flex min-h-screen flex-col  overflow-x-hidden">
       
        <HeroSectionPortfolio /> 
         <SectionTwoPortfolio></SectionTwoPortfolio>
       <SectionthreePortfolio></SectionthreePortfolio>

        <SectionforPortfolio></SectionforPortfolio>
           {/* <Sectiontfive></Sectiontfive> 
          <SectionsixService></SectionsixService>
           <Sectionseven></Sectionseven>  */}
           <div className="mt-8"></div>
                         
      


     </main>
  )
 }