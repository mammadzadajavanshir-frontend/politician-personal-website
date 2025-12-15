import ContactBanner from "../../Sections/ContactSections/ContactBanner"
// @ts-ignore: implicit any from .jsx module without declaration
import ContactForm from "../../Sections/ContactSections/ContactForm"



const ContactPage = () => {
    return (
        <div className="font-bold ">
            <ContactBanner />
            <ContactForm />
             
        </div>
    )
}

export default ContactPage