import React from 'react'
import { RiFacebookBoxFill, RiInstagramFill, RiTwitterFill } from 'react-icons/ri'

const Footer = () => {
  return (

        <footer className=' max-w-7xl mx-auto'>
            <div className=' flex flex-col md:flex-row justify-between items-center border-t-2 py-4'>
                <div className=' flex space-x-6 mb-2 px-10'>
                    <a href="https://www.facebook.com" target='_blank' rel='noopener noreferrer' aria-label='visit our Facebook page'>
                    <RiTwitterFill /></a>
                    <a href="https://www.twitter.com" target='_blank' rel='noopener noreferrer' aria-label='visit our Facebook page'>
                    <RiFacebookBoxFill /></a>
                    <a href="https://www.instgram.com" target='_blank' rel='noopener noreferrer' aria-label='visit our Facebook page'>
                    <RiInstagramFill /></a>
                </div>
                <p className=' text-sm  px-10'> &copy; 2024 VastuSpaze .All rights reserved.</p>
            </div>
        </footer>
   
  )
}

export default Footer