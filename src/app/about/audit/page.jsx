"use client";
import Sidebar from '@/component/Sidebar'
import React, { useState } from 'react'
import { Plus, Minus } from "lucide-react";

const page = () => {

  const [openIndex, setOpenIndex] = useState(null);  
  const [openIndex1, setOpenIndex1] = useState(null);  

  const toggleAccordion = (index) => { 
    if (openIndex === index) { 
        setOpenIndex(null); 
     } else
         { setOpenIndex(index); 

          } 
        };



        const toggleAccordion1 = (index) => { 
    if (openIndex1 === index) { 
        setOpenIndex1(null); 
     } else
         { setOpenIndex1(index); 

          } 
        };


const data = [
     { question: "Analysis Of Air Quality And Biodiversity", answer: "This section explains how air quality and biodiversity were analyzed in detail." },
     { question: "Analysis Of Water Quality And Usage", answer: "This section covers methods of water testing and usage analysis." }, 
     { question: "Analysis Of Energy Consumption And Costs", answer: "This section provides insights into energy consumption and cost evaluation." } 
    ];

    const data2=[{ question: "Air quality", answer: "This section discusses the waste management practices in place and their effectiveness." },
        {
            question: "Water quality", answer: "This section outlines the water conservation measures and their impact."
        },
    { question: "Energy consumption", answer: "This section details the energy-saving initiatives and their outcomes." }
    ]

  return (
    <>
    <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover '>
       
       <img src="/audit1.jpg" alt="asbimg" className='w-full h-full object-cover'/>

        </div>
        <div className='customContainer h-auto flex justify-center mx-auto mt-20 mb-20'>
          <div className='hidden md:w-1/4 md:flex p-5'>
            <Sidebar/>
          </div>
          <div className='w-full md:w-3/4 '>
            <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl  font-semibold text-[#282828]'>Green Audit Report</h1>
            <p className='text-[14px] text-[#282828] mt-5'>Green auditing is a means of assessing environmental performance (Welford, 2002). It is a systematic, documented, periodic, and objective review by regulated entities of facility operations and practices related to meeting environmental requirements (EPA, 2003). It is otherwise the systematic examination of the interactions between any operation and its surroundings. This includes all emissions to air; land and water; legal constraints; the effects on the neighbouring community; landscape and ecology; the public’s perception of the operating company in the local area. Green audit does not stop all compliance with legislation. Nor is it a ‘green washing’ public relations exercise. Rather it is a total strategic approach to the organisation’s activities. </p>
 <p className='text-[14px] text-[#282828] mt-5'>We would like to thank our Principal, Dr. Sunita Verma for her consent to conduct this Green audit. We would like to sincerely thank all the Departments, students, teaching and non teaching staff for their kind cooperation with us during this survey. We would also like to specially thank the Laboratory Assistants who helped us a lot in furnishing this information.</p>
 <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-[#282828] mt-8'>Acknowledgementt</h2>
  <ol className='list-decimal list-inside text-[14px] text-[#282828] mt-4 space-y-2'>
    <li>Audit is a systematic approach.</li>
    <li>Audit is conducted objectively.</li>
    <li>Auditor obtains and evaluates evidence.</li>
    <li>Evidence obtained and evaluated by the auditor concerns assertions about economic actions and events.</li>
    <li>Auditor ascertains the degree of correspondence between assertions and established criteria.</li>
    <li>Goal, or objective, of the audit is communicating the results to interested users.</li>
  </ol>
 
          </div>


        </div>
         <div className='customContainer h-auto flex flex-col  justify-center mx-auto mt-20 mb-20'>
         <div className='w-full h-auto'>
           <h4 className='text-[30px] font-semibold text-[#0AAEAF] mt-8'>Acknowledgementt</h4>
  <ol className='list-decimal list-inside text-[14px] text-[#282828] mt-4 space-y-2'>
    <li>Verifying compliance: Verifying compliance with standards or best available techniques.</li>
    <li>Identifying problems: Detecting any leakage, spills or other such problems with the operations and processes.</li>
    <li>Formulating environmental policy: Formulating the organisation’s environmental policy if there is no existing policy.</li>
    <li>Measuring environmental impact: Measuring the environmental impact of each and every process and operation on the air, water, soil, worker health and safety and society at large.</li>
    <li>Measuring performance: Measuring the environmental performance of an organisation against best practices.</li>
    <li>Confirming environmental management system effectiveness: Giving an indication of the effectiveness of the system and suggestions for improvement.</li>
    <li>Providing a database: Providing a database for corrective action and future plans.</li>
    <li>Developing the organization’s environmental strategy: Enabling management to develop its environmental strategy for moving towards a greener corporate and performance culture.</li>
    <li>Communication: Communicating its environmental performance to its stakeholders though reporting will enhance the image of the company.</li>
  </ol>

         </div>
         <div className='w-full h-auto'>
           <h4 className='text-[30px] font-semibold text-[#0AAEAF] mt-8'>The audit process:</h4>
  <p className='text-[14px] text-[#282828] mt-4'>The present audit is a Preaudit to collect the details required for external auditing.</p>

         </div>

         <div className='w-full h-auto'>
           <h4 className='text-[30px] font-semibold text-[#0AAEAF] mt-8'>Preaudit activities</h4>
           <h6 className='text-[16px]  text-black mt-4'> The preaudit activities include the following:</h6>

  <ol className='list-decimal list-inside text-[14px] text-[#282828] mt-4 space-y-2'>
    <li>The sites / area /division that are to be audited need to be determined and selected.</li>
    <li>The auditee were informed of the date of the audit enabled them to adjust and become used to the concept.</li>
    <li>The audit scope were identified. The auditee were consulted when establishing the scope.</li>
    <li>The audit plan was designed in such a way that it accommodated changes based on information gathered during the audit and effective use of resources.</li>
    <li>Audit team and assignment of responsibility were established.</li>
    <li>The chosen working papers were collected. This facilitated the auditors’ investigations on the sites.</li>
    <li>The background information on the facility including the facility organisation, layout and processes, and the relevant regulations and standards, were collected.</li>
    <li>The background information on the site’s historical uses, and the location of soil and groundwater contamination were collected.</li>
    <li>The preaudit questionnaire was informed to auditee (Humphrey and Hadley, (2000).</li>
  </ol>

         </div>
<div className='w-full h-auto'>
           <h4 className='text-[30px] font-semibold text-[#0AAEAF] mt-8'>Onsite audit activities</h4>
           <h6 className='text-[16px]  text-black mt-4'>  The onsite audit includes:</h6>

  <ol className='list-decimal list-inside text-[14px] text-[#282828] mt-4 space-y-2'>

    <li>The opening meeting is the first step between the audit team and auditee. In this meeting the purpose of audit, the procedure and the time schedule were discussed.</li>
    <li>Site inspection is the second step for onsite activity. In this step the audit team discovered matters which are important to the audit but which were not identified at the planning stage.</li>
    <li>Onsite phase of the audit developed a working understanding of how the facility manages the activities that influence the environment and how any EMS, if there is one, works.</li>
    <li>Assessed strengths and weaknesses of the auditee’s management controls and risks associated with their failure were established.</li>
    <li>Gathering audit evidence ie, collecting data and information using audit protocol.</li>
    <li>Communicated with the staff of the auditee to obtain most information.</li>
    <li>Evaluated the audit evidence against the objectives established for the audit.</li> 
    <li>An exit meeting to explain the audit findings. (Humphrey and Hadley, 2000).</li>
  </ol>

         </div>

         <div className='w-full h-auto'>
  <h4 className='text-[30px] font-semibold text-[#0AAEAF] mt-8'>Procedure Followed</h4>
  <h5 className='text-[16px] text-black mt-4'>The assigned topics were as follows:</h5>

  <ol className='list-decimal list-inside text-[14px] text-[#282828] mt-4 space-y-2'>
    <li>Analysis of Air Quality and Biodiversity</li>
    <li>Analysis of Water quality and usage</li>
    <li>Analysis of Energy consumption and costs</li>
    <li>Analysis of waste generation and disposal</li>
  </ol>

  <p className='text-[14px] text-[#282828] mt-4'>
    All the data were united and based on these, a report was formulated.
  </p>
</div>
 <div className="w-full mx-auto mt-10"> <h2 className="text-lg font-semibold mb-4">Report</h2> <div className="bg-[#0AAEAF] text-white rounded-md">
     {data.map((item, index) => ( 
        <div key={index} className="border-b border-white/40"> 
        <div className="flex justify-between items-center p-4 cursor-pointer" onClick={() => toggleAccordion(index)} > 
        <span className="font-medium">{index + 1}. {item.question}</span>
         {openIndex === index ? ( <Minus className="w-5 h-5" /> ) : ( <Plus className="w-5 h-5" /> )} 
         </div> 
         {openIndex === index && ( <div className="p-4 bg-[#0AAEAF] text-white text-sm"> {item.answer} </div> )} 
         </div> ))} 
         </div> 
         </div>

    
   <div className='w-full h-auto mt-10'>

           <h6 className='text-[16px] font-semibold text-black mt-4'>  Observations</h6>

  <ol className='list-decimal list-inside text-[14px] text-[#282828] mt-4 space-y-2'>

       <li>On analyzing the air quality, we could assess that there are many pollutants in our environment (either in micro quantities or macro quantities), from the vehicles of the road. The burning of wastes, especially plastic waste, also causes emission of poisonous gases into the atmosphere. But, there are many plants in our campus that purify the polluted air and supply enough oxygen for us.</li> 
       <li>Likewise, there are sufficient water outlets for the students and water coolers for the departments. But it is essential to check whether all these are working or not and whether the taps are leaking or not.</li>

<li>Energy consumption is yet another component that is to be taken care of. A few numbers of fans and tube lights are not working. An autoclave and a cooler are also not working.
Waste generated is mostly burned inside the ring near dog kennel. Organic waste is sometimes put in biogas plant and sometimes fed to pigs. Fortunately, the nonteaching staff of the college is available to clean the college.</li>
  </ol>

         </div>


<div className="w-full mx-auto mt-10"> <h2 className="text-lg font-semibold mb-4">Report</h2> <div className="bg-[#0AAEAF] text-white rounded-md">
     {data2.map((item, index) => ( 
        <div key={index} className="border-b border-white/40"> 
        <div className="flex justify-between items-center p-4 cursor-pointer" onClick={() => toggleAccordion1(index)} > 
        <span className="font-medium">{index + 1}. {item.question}</span>
         {openIndex1 === index ? ( <Minus className="w-5 h-5" /> ) : ( <Plus className="w-5 h-5" /> )} 
         </div> 
         {openIndex1 === index && ( <div className="p-4 bg-[#0AAEAF] text-white text-sm"> {item.answer} </div> )} 
         </div> ))} 
         </div> 
         </div>

         
<div className='w-full h-auto mt-10'>
<h4 className='text-[30px] font-semibold text-[#0AAEAF] mt-8'>Conclusion</h4>
           
           <p className='text-[14px] text-[#282828] mt-5'>We, at Asian School of Business believe that we have successfully completed the analysis of various environmental components. We hope that the suggestions put forward by us would be considered by the college and implemented as soon as possible.</p>

           <h6 className='text-[16px] font-semibold text-black mt-4'>Postaudit activities (to be conducted)</h6>

           <p className='text-[14px] text-[#282828] mt-2'>P 
Post audit activities begin with the preparation of a draft report. The draft report should be reviewed by the facility personnel directly involved in the audit. The final report should be derived from it and it should then be distributed to all interested parties within the organisation. Humphrey and Hadley (2000) confirm that it is important for management to follow up the report and develop an action plan to implement those audit findings.</p>

  

         </div>



         </div>
    </>
  )
}

export default page
