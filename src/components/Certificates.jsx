import Header from './Header'
import certificatesData from '../certificatesData'
import Side from './Side'
export default function Certificates(){

    /* pathname to highligh title */
    let pathName= window.location.pathname
    console.log(Boolean(pathName))
    const certificatesHtml=certificatesData.map(certificate=>{
                        return  <div className='certificate-card ' key={certificate.id}>
                                    {certificate.title==="McKinsey Forward Program"?(<a href="https://www.credly.com/badges/fba1f54e-4204-4fe3-b835-a58ee6f8029a/linked_in_profile"><img src={certificate.imgUrl} alt="" className='certificate-img cursor-pointer'/></a>):<img src={certificate.imgUrl} alt="" className='certificate-img cursor-pointer'/>}
                                    <date>{certificate.date}</date>
                                    <p className='white-highlight'>{certificate.title}</p>
                                    <p>{certificate.organization}</p>
                                </div>
                    })
    return(
        
        <main>
            <Side/>
            <section className='about'>
                <div className='certificates-intro'>
                    <div className='about-me-head'>
                        <h1>Certificates</h1>
                        <Header certificatesClass={Boolean(pathName)===true&&"yellow"}/>
                    </div>
                    <hr />
                    {/* <p className='yellow '>All</p> */}
                </div>

                <div className='certificates-card-container'>
                        {certificatesHtml}
                </div>
         
            </section>
        </main>
        
    )
}