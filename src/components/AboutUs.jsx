import React from 'react'

function AboutUs() {
  let array = [
    {
      no: '01.', item: 'Prove every project', para: 'Our Non-profit Organization delivers transparent and accountable results for every project we undertake.', proof: 'See Proof'
    },
    {
      no: '02.', item: 'Open book', para: 'We firmly belive in transparency and strive to maintain as open book approach with all stakeholders.', proof: 'View Financials'

    },
    {
      no: '03.', item: 'Local partnerships', para: 'Building strong relationships with the community is vital and we work closely with local partners.', proof: 'Learn More'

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
  return (
    <>
      <div style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1624137527136-66e631bdaa0e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2hhcml0eSUyMGJveCUyMGltYWdlfGVufDB8fDB8fHww)', backgroundSize: 'cover', backgroundPosition: 'center', height: '55vh', opacity: '0.9', position: 'absolute', top: '0', right: '0', left: '0' }}>
        <div style={{ position: 'relative', top: '140px' }} className="px-5">
          <h1 style={{ fontSize: '40px', color: 'white' }}>AboutUs</h1>
          <p className="py-2 fs-5 text-white my-5">Learn more about our non-profit organization and our mission to make a positive impact on the world through our charitable initiatives.</p>
          <div style={{ position: 'relative', top: '220px' }}>
            <h1>Making the world a better place</h1>
            <p className="my-3">Join Non-profit Organisation in our mission of making the world a better place. We strive to create positive change through various charitable initiatives and community outreach programs.</p>
            <h4>Changing Lives</h4>
            <p>Improving lives one step at a time with our non-profit organization.</p>
            <h4 className="my-3">Building Futures</h4>
            <p>Creating opportunities and a better future with our non-profit organization.</p>
            {
              imgs.map((items, index) => {
                return <div key={index} className="my-3">
                  <img fetchPriority={items.fetchpriority} decoding="async" width="320" height="350" src={items.img} className={items.class} alt="" srcSet={items.srcset
                  } sizes="(max-width: 320px) 100vw, 320px"></img>
                </div>
              })
            };
            {
              array.map((mainitems, index) => {
                return <div key={index} className="border-2 border rounded-top px-3 mt-5 bg-white py-4">
                  <h2 className="text-muted">{mainitems.no}</h2>
                  <h5>{mainitems.item}</h5>
                  <p>{mainitems.para}</p>
                  <h6 className="fw-bold">{mainitems.proof}</h6>
                </div>
              })
            };
            <div style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center' }}>
              <h4 className="my-4">MAKE A DIFFERENCE TODAY</h4>
              <h1 className="text-center">Your contribution matters. Support our cause by making a donation.</h1>
              <p className="text-center my-4">Every dollar counts and helps us bring hope, joy, and essential resources to those in need. Together, we can create a better tomorrow.</p>
              <button className="btn btn-success">Donate Today</button>
              <img loading="lazy" decoding="async" width="360" height="360" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/about-02.jpg" className="attachment-large size-large wp-image-398 rounded my-4" alt="" srcSet="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/about-02.jpg 560w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/about-02-300x300.jpg 300w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/about-02-150x150.jpg 150w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/about-02-400x400.jpg 400w" sizes="(max-width: 560px) 100vw, 560px"></img>
              <h1 className="my-3">Our Vision & Mission</h1>
              <p>Non-profit Organisation's vision is to create a world where all people have equal access to education and healthcare. Our mission is to provide the necessary resources and support to underprivileged communities to improve their quality of life.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AboutUs
