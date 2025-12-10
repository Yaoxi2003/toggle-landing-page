import heroImgDesk from '../assets/images/image-hero-desktop.png'
import heroImgMobile from '../assets/images/image-hero-mobile.png'
import audiophile from '../assets/images/client-audiophile.svg'
import databiz from '../assets/images/client-databiz.svg'
import maker from '../assets/images/client-maker.svg'
import meet from '../assets/images/client-meet.svg'


export default function Hero(props) {
    return (
    <section className='pb-10 lg:py-12'>
        <div className='max-w-maxContent mx-auto lg:flex lg:justify-between lg:items-center'>

            <picture className='max-w-[500px] lg:order-1'>
                <source media='(min-width: 1024px)' srcSet={heroImgDesk}/>
                <img src={heroImgMobile} alt="mobile hero background image" className='w-full object-cover' />
            </picture>
            
            {/* content */}
            <div className="px-4">

                <div className='my-12
                                text-center lg:text-left'>
                    <h1 className='text-[36px] sm:text-[64px] lg:text-[80px] lg:max-w-[540px]'>{props.heroTitle}</h1>
                    <p className='lg:m-0 lg:my-12
                                my-4 max-w-[580px] mx-auto sm:my-8 lg:max-w-[450px]'>{props.heroIntro}</p>
                    <button className='btn-primary'>{props.heroBtn}</button>
                </div>
                
                <div className='flex items-center justify-between sm:justify-center sm:gap-12 lg:justify-start lg:mt-25'>
                    <img className='w-[80px] sm:w-[120px] lg:w-[100px]' src={databiz} alt="icons" />
                    <img className='w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] lg:w-[100px]' src={audiophile} alt="icons" />
                    <img className='w-[80px] sm:w-[120px] lg:w-[100px]' src={maker} alt="icons" />
                    <img className='w-[80px] sm:w-[120px] lg:w-[100px]' src={meet} alt="icons" />
                </div>

            </div>
        </div>
    </section>
    )
}