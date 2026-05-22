import React, { useEffect, useState } from 'react'
import Card from './Card'

const ProductList = () => {
    const [products, setProducts] = useState([])
    const [error, setError] = useState(false)
    const [loading, setLoading] = useState(true)

    async function fetchData() {
        try {
            const res = await fetch('https://674e84f1635bad45618eebc1.mockapi.io/api/v1/zeptoproducts')

            if (!res.ok) {
                setError(true)
                setLoading(false)
            } else {
                const data = await res.json()
                setProducts(data)
                setError(false)
                setLoading(false)
            }
        } catch (error) {
            setError(true)
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    if (loading) return <p>Loading....</p>
    if (error) return <p>404 Page</p>

    return (
        <>
            <div>ProductList</div>

            <div className="container-fluid">
                <div className="row">
                    {
                        products.map((prod, i) => (
                            <div className='col border' key={i}>
                                <Card product={prod} />
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default ProductList