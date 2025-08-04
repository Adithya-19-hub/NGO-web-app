import React from 'react'

function HomePage() {
    let array = [
        {
            no: '01.', item: 'Causes', para: 'We support education, healthcare, and poverty reduction.', proof: 'See Proof'
        },
        {
            no: '02.', item: 'Get involved', para: 'Volunteer or donate your skills to make a difference.', proof: 'View Financials'

        },
        {
            no: '03.', item: 'Donation', para: 'Contribute today and help us change lives and build a better future.', proof: 'Learn More'

        }
    ];

    const imgs = [
        {
            img: "https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-0001.jpg",
            srcset: "https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-0001.jpg 320w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-0001-274x300.jpg 274w",
            fetchpriority: 'high',
            class: 'attachment-large size-large wp-image-463 rounded'
        },
        {
            img: "https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-03.jpg",
            srcset: "https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-03.jpg 320w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-03-300x240.jpg 300w",
            class: 'attachment-large size-large wp-image-374 rounded'

        },
        {
            img: "https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-02.jpg",
            srcset: "https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-02.jpg 320w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-02-300x240.jpg 300w",
            class: 'attachment-large size-large wp-image-373 rounded'

        },
        {
            img: "https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-0004.jpg",
            srcset: "https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-0004.jpg 320w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-0004-274x300.jpg 274w",
            class: 'attachment-large size-large wp-image-464 rounded'

        },
    ]

    const images2 = [
        {
            link: 'https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-01.svg',
            classname: 'attachment-large size-large wp-image-477'
        },
        {
            link: 'https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-02.svg',
            classname: 'attachment-large size-large wp-image-478'
        },
        {
            link: 'https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-04.svg',
            classname: 'attachment-large size-large wp-image-480'
        },
        {
            link: 'https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-06.svg',
            classname: 'attachment-large size-large wp-image-482'
        },
        {
            link: 'https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-03.svg',
            classname: 'attachment-large size-large wp-image-479'
        },
        {
            link: 'https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-05.svg',
            classname: 'attachment-large size-large wp-image-481'
        },
    ]
    return (
        <>
            <div className="" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1589190887320-d1b6af2bdac3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjQ1fHxjaGFyaXR5JTIwaW1hZ2VzfGVufDB8fDB8fHww)', backgroundSize: 'cover', backgroundPosition: 'center', height: '55vh', opacity: '0.9', position: 'absolute', top: '0', right: '0', left: '0' }}>
                <div style={{ margin: '5px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', top: '100px' }}>
                    <h1 className="text-white text-center" style={{ fontSize: '35px' }}>Empowering <br />Change,One Step at <br />a Time</h1>
                    <p className="text-white text-center" style={{ fontSize: '19px' }}>Every small act of kindness creates a <br />ripple of positive change. Join us in <br />making a difference lives together.</p>
                    <button className="btn btn-success py-2 px-3">Donate Now</button>
                    {
                        array.map((mainitems, index) => {
                            return <div key={index} className="border-2 border rounded-top px-3 mt-5 bg-white py-4">
                                <h2 className="text-muted">{mainitems.no}</h2>
                                <h5>{mainitems.item}</h5>
                                <p>{mainitems.para}</p>
                                <h6 className="fw-bold">{mainitems.proof}</h6>
                            </div>
                        })
                    }
                    <div className="my-5">
                        <h4 className="my-3">About Us</h4>
                        <h1 className="my-3">Our journey of compassion and hope</h1>
                        <p className="my-3">Join us on a journey towards compassion and hope. Through our non-profit organisation, we strive to make a positive impact on the world.</p>
                        <button className="btn btn-success-outline border border-2 my-3 border-black">Read More</button>
                    </div>
                    {
                        imgs.map((items, index) => {
                            return <div key={index} className="my-3">
                                <img fetchPriority={items.fetchpriority} decoding="async" width="320" height="350" src={items.img} className={items.class} alt="" srcSet={items.srcset
                                } sizes="(max-width: 320px) 100vw, 320px"></img>
                            </div>
                        })
                    };
                    <div className="my-5">
                        <h4 className="my-3">OUR IMPACT</h4>
                        <h1 className="my-3">The impact we have made in our community</h1>
                        <p className="my-3">We have made a significant impact in our community through our non-profit organization. By providing services and support to those in need, we have created a positive change. Our efforts have helped to improve the lives of many and we are committed to continuing to make a difference.</p>
                    </div>
                    <div>
                        <img loading="lazy" decoding="async" width="410" height="430" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05.jpg" className="attachment-large size-large wp-image-376 rounded" alt="" srcSet="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05.jpg 560w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05-300x300.jpg 300w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05-150x150.jpg 150w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05-400x400.jpg 400w" sizes="(max-width: 560px) 100vw, 560px"></img>
                    </div>
                    <div className="my-5">
                        <h4 className="my-3">GET INVOLVED</h4>
                        <h1 className="my-3">Join our movement for change</h1>
                        <p className="my-3">Join our non-profit organisation and be a part of our movement for positive change. We empower communities, support vulnerable individuals and strive towards building an equitable society. Together, we can create a better world. .</p>
                        <button className="py-2 px-2 rounded my-2">Register Now</button>
                    </div>
                    <h1 className="">OUR PARTNERS</h1>
                    <div style={{ display: 'grid', gridTemplateColumns: '210px 210px', marginTop: '30px' }}>
                        {
                            images2.map((items, index) => {
                                return <div key={index}>
                                    <img loading="lazy" decoding="async" width="218" height="100" src={items.link} className={items.classname} alt=""></img>
                                </div>
                            })
                        }
                    </div>
                </div>
            </div>
        </>

    )
}

export default HomePage
