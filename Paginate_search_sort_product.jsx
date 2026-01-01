import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [isSearching, setIsSearching] = useState(false)
  const [input, setInput] = useState('')
  const limit = 10
  const skip = (currentPage - 1) * limit
  const [checkOption, setCheckOption]=useState(false)

  const options=["lower price first", "Descending Age", "ID"]

  useEffect(() => {
    const fetchPromise = fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`)
    fetchPromise.then(res => res.json())
      .then(data => {
        {
          console.log("data", data)
          console.log("products", data.products)
          setProducts(data.products)
        }
      })
      .catch((err) =>
        console.log("error occured", err)

      )
  }, [limit, skip])
  const lastPage = (products.length) / limit
  const handlePrev = () => {
    setCurrentPage(prev => prev - 1)
  }
  const handleNext = () => {
    setCurrentPage(prev => prev + 1)
  }
  function debounceFunction(fn, delay) {
    let timerId
    return function (...args) {
      clearTimeout(timerId)
      timerId = setTimeout(() => {
        fn(...args)
      }, delay)
    }
  }


  const handleSubmit = (e) => {
    e.preventDefault()

    setIsSearching(true)
    const res = products.filter((prod) =>
      prod.title.toLowerCase().includes(input.toLowerCase())
    )
    setFilteredProducts(res)
  }


  //google like func implementation trial 
  // const handleInput = (e) => {
  //   setIsSearching(true)
  //   setInput(e.target.value)
  //   function responseSetter(){
  //     const res = products.filter((prod) => {
  //       return prod.title.toLowerCase().includes(input.toLowerCase())
  //     })
  //     setFilteredProducts(res)
  //   }
  //   const debouncedResponseSetter=debounceFunction(responseSetter,1000)
  //   debouncedResponseSetter()
  // }
  const productToShow = isSearching ? filteredProducts : products
  
  const handleSelect=(e)=>{
    const switchOption=e.target.value
    setIsSearching(true)
    const prodArr= isSearching? [...filteredProducts]: [...products]
    
    switch(switchOption){
      case "lower price first":{
        
        const res=prodArr.sort((a,b)=> a.price-b.price)       
        setFilteredProducts(res)
        break
      }
      case "ID":{ 
        const res=prodArr.sort((a,b)=> b.id-a.id)
        setFilteredProducts(res)
        break
      }

       default: 
      break
    }
  }
  console.log("after filtering with price", filteredProducts)
  return (
    <>
      
      <h1>Products</h1>
      <h2>Debounce search input: trial</h2>
      <div>
        <p>Sort By</p>
        <select 
        onChange={handleSelect}
        >
          { options.map( (opt=>{ 
            return <option key={opt} value={opt}>{opt}</option>
          })) }
        </select>
      </div>
      
      <div>
        {isSearching ? <button
          onClick={() => setIsSearching(prev => !prev)}
        >Reset</button> :
          (<form action="" onSubmit={handleSubmit}>
            <input type="text"
              onChange={(e) => setInput(e.target.value)}
            />
            <button>Search</button>
          </form>)}
      </div>
      {productToShow.length > 0 ? (
        <div>
          <div>
            {
              productToShow.map((prod) => {
                return <li key={prod.id}>{prod.title}</li>
              })}
          </div>
          <div>
            <button disabled={currentPage === 1} onClick={handlePrev}>Previous</button>
            <button disabled={currentPage === lastPage} onClick={handleNext}>Next</button>
          </div>
        </div>
      ) : (
        <div>
          <h3>Products loading...</h3>
        </div>
      )}
    </>
  )

}


export default App 
