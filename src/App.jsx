import React from "react";
import Card from "./components/Card";

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://www.pngall.com/wp-content/uploads/13/Google-Logo.png",
    companyName: "Google",
    datePosted: "3 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/027/127/473/non_2x/microsoft-logo-microsoft-icon-transparent-free-png.png",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Entry Level",
    pay: "$48/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Cloud Support Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.pNt3eE2adoxOx-UWzhBJogHaE6?pid=Api&P=0&h=180",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$62/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://storage.googleapis.com/webdesignledger.pub.network/WDL/maxresdefault.jpg",
    companyName: "Apple",
    datePosted: "4 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/571/original/netflix-logo-on-transparent-background-free-vector.jpg",
    companyName: "Netflix",
    datePosted: "10 days ago",
    post: "Backend Engineer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logosmarcas.net/wp-content/uploads/2020/11/Nvidia-Logo.png",
    companyName: "NVIDIA",
    datePosted: "3 weeks ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.A3NwFbvwVbAoAbWESsEJaQAAAA?pid=Api&P=0&h=180",
    companyName: "Adobe",
    datePosted: "6 days ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.YTBIiJGeLVxHGrN6BGIhGgHaHa?pid=Api&P=0&h=180",
    companyName: "Oracle",
    datePosted: "1 month ago",
    post: "Database Engineer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$52/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://www.salesforce.com/news/wp-content/uploads/sites/3/2021/05/Salesforce-logo.jpg",
    companyName: "Salesforce",
    datePosted: "2 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Entry Level",
    pay: "$58/hr",
    location: "Mumbai, India"
  }
];

  console.log(jobOpenings);
  return (
    <div className="parent">
      {jobOpenings.map(function(elem){
        return <Card company={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} date={elem.datePosted} payment={elem.pay} location={elem.location} logo={elem.brandLogo}/>
      })}
    </div>
  )
}

export default App;