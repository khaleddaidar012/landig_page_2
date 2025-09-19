import React from 'react'
import { CONTACT_INFO } from '../src/constants'
import { RiMailLine, RiMapPin2Line, RiPhoneLine } from 'react-icons/ri'

const ContactUs = () => {
    return (
    <section className="max-w-7xl mx-auto px-4" id="contact">
        <div className="my-20">
        <h2 className="text-xl lg:text-3xl tracking-tight text-center uppercase mb-12">
            Contact Us
        </h2>
        <p className="max-w-2xl text-lg mb-12 text-center mx-auto">
            {CONTACT_INFO.text}
        </p>

        {/* عناصر التواصل */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Phone */}
            <div className="flex items-start space-x-4">
            <RiPhoneLine className="text-3xl text-blue-600 flex-shrink-0" />
            <div>
                <p className="text-lg font-semibold">{CONTACT_INFO.phone.label}</p>
                <p className="text-neutral-600">{CONTACT_INFO.phone.value}</p>
            </div>
            </div>

          {/* Email */}
            <div className="flex items-start space-x-4">
            <RiMailLine className="text-3xl text-blue-600 flex-shrink-0" />
            <div>
                <p className="text-lg font-semibold">{CONTACT_INFO.email.label}</p>
                <p className="text-neutral-600">{CONTACT_INFO.email.value}</p>
            </div>
            </div>

          {/* Address */}
            <div className="flex items-start space-x-4">
            <RiMapPin2Line className="text-3xl text-blue-600 flex-shrink-0" />
            <div>
                <p className="text-lg font-semibold">{CONTACT_INFO.address.label}</p>
                <p className="text-neutral-600">{CONTACT_INFO.address.value}</p>
            </div>
            </div>
        </div>
        </div>
    </section>
    )  
}

export default ContactUs
