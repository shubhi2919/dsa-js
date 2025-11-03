///my initial solution
const accordianStyle = {
    backgroundColor: "lightgray",
    padding: "8px",
    textAlign: "left",
    fontWeight: "bold",
    margin: "6px",
    cursor:"pointer"
}

function Accordion( {items} ) {
    const [showIndex, setShowIndex] = useState(null);
    const handleToggle = (index) => {
        setShowIndex(showIndex === index ? null : index);
    }
    //handle empty list 
    if (items == null ||items.length == 0 ){
        return <p> No items available</p>
    }
    return (
        <div style={{ margin: "4px" }}>
             
            {items.map((item,index) => (
                <div onClick={()=>handleToggle(index)}
                    style={accordianStyle}
                >{item.title} <FaChevronDown style={{ float: "right" }} />
                    {showIndex === index && (<div>{item.content}</div>)}
                </div>
               
            ))}
          
       
        </div>
    );
}

export default Accordion;


//my solution after akshay's video
