import React, { Fragment } from 'react'
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const Work = () => {
    let mes=[
        {
            nam:"E-MAIL",
            con:"contact@example.com"
        },
        {
            nam:"PHONE",
            con:"202-555-7890"
        },
        {
            nam:"LOCATION",
            con:"123 Fifth Avenue, NY 10160, New York, USA"
        }
    ]
  return <>
    <section className=' h-169 flex flex-col bg-[#eaf3ee] justify-center items-center gap-12'>
        <h1 className='text-[52px]'>Work with me online or in-person</h1>
        <main className=' w-274 h-100 flex gap-20'>
            <aside  className=' w-95 h-full flex flex-col justify-center gap-6'>
                <div className='flex flex-col gap-5'>
                    {
                        mes.map((ele,index)=>{
                            let {nam,con}=ele
                            return<Fragment key={index}>
                               <div>
                                 <p className='text-[14px]'>{nam}</p>
                                <p className='text-[19.5px]'>{con}</p>
                               </div>
                            </Fragment>
                        })
                    }
                </div>
                <div className='flex gap-3'>
                    <h1 className='border h-13 w-13 rounded-full flex justify-center items-center bg-[#137547] text-white'><FaTwitter className='h-10 w-6'/></h1>
                    <h1 className='border h-13 w-13 rounded-full flex justify-center items-center bg-[#137547] text-white'><FaInstagram className='h-10 w-6'/></h1>
                    <h1 className='border h-13 w-13 rounded-full flex justify-center items-center bg-[#137547] text-white'><FaYoutube className='h-10 w-6'/></h1>
                </div>
            </aside>
            <aside className='text-[23px] w-159  gap-10 flex flex-col'>
                <h1>You can use this final section to write some directions to <br />your physical location, or any other useful information.</h1>
                <h1>If you’re using this template to build a website, and <br />have any questions at all, I’d love to help!</h1>
                <h1>Just search for WP Maker to find our YouTube channel. <br />Leave a comment on any video – I always reply.</h1>
                <h1>Thank you so much for watching our tutorials!</h1>
            </aside>
        </main>
    </section>
  </>
}

export default Work