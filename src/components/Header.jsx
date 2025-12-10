import logo from '../assets/images/logo.svg'
import { useState } from 'react'

export default function Header() {

    const [on, setOn] = useState(false)
    const [feaOn, setFeaOn] = useState(false)
    const [companyOn, setCompanyOn] = useState(false)

    function handleMenu() { setOn(prev => !prev) }

    function tagOneHandle() { setFeaOn(prev => !prev) }

    function tagTwoHandle() { setCompanyOn(prev => !prev) }

    return (
        <header className='py-6'>
            <div className='px-4 lg:px-8 flex justify-between items-center'>
                <picture>
                    <img src={logo} alt="A snap logo" />
                </picture>
                {/* navbar */}
                <nav className='lg:w-9/10'>
                
                    {/* hambuger  menu */}
                    <svg onClick={handleMenu} width="32" height="18" className='lg:hidden cursor-pointer' xmlns="http://www.w3.org/2000/svg"><g fill="#151515" fill-rule="evenodd"><path d="M0 0h32v2H0zM0 8h32v2H0zM0 16h32v2H0z"/></g></svg>

                    {/* mobile sidebar */}
                    {on && 
                        <div className='p-6 absolute top-0 bottom-0 right-0 w-[250px] z-10 bg-white'>
                            {/* close menu */}
                            <svg onClick={handleMenu} className='ml-auto mb-10 cursor-pointer' width="26" height="26" xmlns="http://www.w3.org/2000/svg"><g fill="#151515" fill-rule="evenodd"><path d="m2.393.98 22.628 22.628-1.414 1.414L.979 2.395z"/><path d="M.98 23.607 23.609.979l1.414 1.414L2.395 25.021z"/></g></svg>
                        
                            <ul className='flex flex-col items-start gap-4 mb-10'>
                                {/* feature toggle */}
                                <li><a onClick={tagOneHandle} className='flex items-center gap-1' href="#">Features 
                                   { feaOn ? <svg width="10" height="6" xmlns="http://www.w3.org/2000/svg"><path stroke="#686868" stroke-width="1.5" fill="none" d="m1 1 4 4 4-4"/></svg> : <svg width="10" height="6" xmlns="http://www.w3.org/2000/svg"><path stroke="#686868" stroke-width="1.5" fill="none" d="m1 5 4-4 4 4"/></svg>}
                                    </a></li>

                                {feaOn && <li className='flex flex-col justify-center gap-3 mx-auto'>
                                        <div className='flex items-center gap-2'>
                                            <svg width="14" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M14 3v12a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h1V1a1 1 0 1 1 2 0v1h2V1a1 1 0 1 1 2 0v1h2V1a1 1 0 0 1 2 0v1h1a1 1 0 0 1 1 1Zm-2 3H2v1h10V6Zm0 3H2v1h10V9Zm0 3H2v1h10v-1Z" fill="#726CEE"/></svg>
                                            <a href="#">Todo List</a>
                                        </div>
                                        <div className='flex items-center gap-2'>
                                            <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M12.667 8.667h-4v4h4v-4ZM11.334 0v1.333H4.667V0h-2v1.333h-1C.75 1.333 0 2.083 0 3v11.333C0 15.25.75 16 1.667 16h12.667C15.25 16 16 15.25 16 14.333V3c0-.917-.75-1.667-1.666-1.667h-1V0h-2Zm3 14.333H1.667V5.5h12.667v8.833Z" fill="#4BB1DA"/></svg>
                                            <a href="#">Calender</a>
                                        </div>
                                        <div className='flex items-center gap-2'>
                                            <svg width="13" height="17" xmlns="http://www.w3.org/2000/svg"><path d="M6.408 13.916c-3.313 0-6-1.343-6-3 0-.612.371-1.18 1-1.654V7.916a5 5 0 0 1 3.041-4.6 2 2 0 0 1 3.507-1.664 2 2 0 0 1 .411 1.664 5.002 5.002 0 0 1 3.041 4.6v1.346c.629.474 1 1.042 1 1.654 0 1.657-2.687 3-6 3Zm0 1c.694 0 1.352-.066 1.984-.16.004.054.016.105.016.16a2 2 0 0 1-4 0c0-.055.012-.106.016-.16.633.094 1.29.16 1.984.16Z" fill="#EDD556"/></svg>
                                            <a href="#">Reminder</a>
                                        </div>
                                        <div className='flex items-center gap-2'>
                                            <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm0 2.133a5.867 5.867 0 1 0 0 11.734A5.867 5.867 0 0 0 8 2.133ZM8 3.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Zm-.533 2.667a.533.533 0 0 0-.534.533v2.133c0 .295.24.534.534.534h3.2a.533.533 0 0 0 0-1.067H8V6.4a.533.533 0 0 0-.533-.533Z" fill="#8E4CB6"/></svg>
                                            <a href="#">Planning</a>
                                        </div>
                                    </li>}    

                                {/* company toggle */}
                                <li><a onClick={tagTwoHandle} className='flex items-center gap-1' href="#">Company
                                    { companyOn ? <svg width="10" height="6" xmlns="http://www.w3.org/2000/svg"><path stroke="#686868" stroke-width="1.5" fill="none" d="m1 1 4 4 4-4"/></svg> : <svg width="10" height="6" xmlns="http://www.w3.org/2000/svg"><path stroke="#686868" stroke-width="1.5" fill="none" d="m1 5 4-4 4 4"/></svg>}
                                    </a></li>
                                
                                {companyOn && <li className='flex flex-col justify-center gap-3 mx-auto'>
                                    <a href="#">History</a>
                                    <a href="#">Our Team</a>
                                    <a href="#">Blog</a>
                                </li>}

                                <li><a href="#">Careers</a></li>
                                <li><a href="#">About</a></li>
                            </ul>

                            <div className='w-full'>
                                <button className='btn-secondary btn-login mb-2 w-full'>Login</button>
                                <button className='btn-secondary w-full'>Register</button>
                            </div>

                        </div>
                    }

                    {/* burry background */}
                    {on && <div className='absolute z-3 inset-0 bg-[#686868] opacity-80'></div>}

                    {/* desktop sidebar */}
                    <div className='items-center justify-between hidden lg:flex'>

                        <ul className='flex gap-12 items-center'>

                            {/* deaktop tag one */}
                           <li><a onClick={tagOneHandle} className='flex items-center gap-1' href="#">Features 
                                   { feaOn ? <svg width="10" height="6" xmlns="http://www.w3.org/2000/svg"><path stroke="#686868" stroke-width="1.5" fill="none" d="m1 1 4 4 4-4"/></svg> : <svg width="10" height="6" xmlns="http://www.w3.org/2000/svg"><path stroke="#686868" stroke-width="1.5" fill="none" d="m1 5 4-4 4 4"/></svg>}
                                    </a></li>

                                {feaOn && <div className='absolute bg-white top-1/15 left-1/14 z-5
                                                        rounded-xl shadow-xl py-5 px-6 flex flex-col justify-center gap-3 mx-auto'>

                                        <div className='flex items-center gap-4'>
                                            <svg width="14" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M14 3v12a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h1V1a1 1 0 1 1 2 0v1h2V1a1 1 0 1 1 2 0v1h2V1a1 1 0 0 1 2 0v1h1a1 1 0 0 1 1 1Zm-2 3H2v1h10V6Zm0 3H2v1h10V9Zm0 3H2v1h10v-1Z" fill="#726CEE"/></svg>
                                            <a href="#">Todo List</a>
                                        </div>
                                        <div className='flex items-center gap-4'>
                                            <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M12.667 8.667h-4v4h4v-4ZM11.334 0v1.333H4.667V0h-2v1.333h-1C.75 1.333 0 2.083 0 3v11.333C0 15.25.75 16 1.667 16h12.667C15.25 16 16 15.25 16 14.333V3c0-.917-.75-1.667-1.666-1.667h-1V0h-2Zm3 14.333H1.667V5.5h12.667v8.833Z" fill="#4BB1DA"/></svg>
                                            <a href="#">Calender</a>
                                        </div>
                                        <div className='flex items-center gap-4'>
                                            <svg width="13" height="17" xmlns="http://www.w3.org/2000/svg"><path d="M6.408 13.916c-3.313 0-6-1.343-6-3 0-.612.371-1.18 1-1.654V7.916a5 5 0 0 1 3.041-4.6 2 2 0 0 1 3.507-1.664 2 2 0 0 1 .411 1.664 5.002 5.002 0 0 1 3.041 4.6v1.346c.629.474 1 1.042 1 1.654 0 1.657-2.687 3-6 3Zm0 1c.694 0 1.352-.066 1.984-.16.004.054.016.105.016.16a2 2 0 0 1-4 0c0-.055.012-.106.016-.16.633.094 1.29.16 1.984.16Z" fill="#EDD556"/></svg>
                                            <a href="#">Reminder</a>
                                        </div>
                                        <div className='flex items-center gap-4'>
                                            <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm0 2.133a5.867 5.867 0 1 0 0 11.734A5.867 5.867 0 0 0 8 2.133ZM8 3.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Zm-.533 2.667a.533.533 0 0 0-.534.533v2.133c0 .295.24.534.534.534h3.2a.533.533 0 0 0 0-1.067H8V6.4a.533.533 0 0 0-.533-.533Z" fill="#8E4CB6"/></svg>
                                            <a href="#">Planning</a>
                                        </div>
                                    </div>}    

                            {/* desktop tag two */}
                              <li><a onClick={tagTwoHandle} className='flex items-center gap-1' href="#">Company
                                    { companyOn ? <svg width="10" height="6" xmlns="http://www.w3.org/2000/svg"><path stroke="#686868" stroke-width="1.5" fill="none" d="m1 1 4 4 4-4"/></svg> : <svg width="10" height="6" xmlns="http://www.w3.org/2000/svg"><path stroke="#686868" stroke-width="1.5" fill="none" d="m1 5 4-4 4 4"/></svg>}
                                    </a></li>
                                
                                {companyOn && <div className='absolute bg-white top-1/15 left-1/6 z-5
                                                        rounded-xl shadow-xl py-5 px-6 flex flex-col justify-center gap-3 mx-auto'>
                                    <a href="#">History</a>
                                    <a href="#">Our Team</a>
                                    <a href="#">Blog</a>
                                </div>}
                            
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">About</a></li>
                        </ul>
                        <div className='flex gap-6 items-cetner'>
                            <button className='btn-secondary btn-login'>Login</button>
                            <button className='btn-secondary'>Register</button>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    )
}





