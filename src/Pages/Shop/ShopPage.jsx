import React from 'react'
import "./ShopPage.css"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function ShopPage() {
  return (
    <>
    <div className='shopSection'>
      <div className='shopsection-text'>
      <h1>Official Store</h1>
      <p>Discover our official products to support your favorite team!</p>
      <button>SHOP NOW</button>
      </div>
    </div>
    <div className='grid-shop'>
       <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://shop.bulls.com/cdn/shop/files/BULLMT0106A.jpg?v=1767815932" />
      <Card.Body>
        <Card.Title>Chicago Bulls Mitchell & Ness Head Coach Baseball Jersey</Card.Title>
        <Card.Text>
          $130.00
        </Card.Text>
        <Button variant="primary">Buy now</Button>
      </Card.Body>
    </Card>
     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://shop.bulls.com/cdn/shop/files/BULLMH0047_C.jpg?v=1725889664" />
      <Card.Body>
        <Card.Title>Chicago Bulls Mitchell & Ness Split Knockout Snapback</Card.Title>
        <Card.Text>
          $23.95
        </Card.Text>
        <Button variant="primary">Buy now</Button>
      </Card.Body>
    </Card>
     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://shop.bulls.com/cdn/shop/files/BULLLS0014A.jpg?v=1767815089&width=533" />
      <Card.Body>
        <Card.Title>Ladies Chicago Bulls Mitchell & Ness Script Lightweight Crewneck</Card.Title>
        <Card.Text>
           $90.00
        </Card.Text>
        <Button variant="primary">Buy now</Button>
      </Card.Body>
    </Card>
     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://shop.bulls.com/cdn/shop/files/BULLMS0061_A_2.jpg?v=1729283468" />
      <Card.Body>
        <Card.Title>Chicago Bulls Mitchell & Ness Head Coach Colorblock Crewneck</Card.Title>
        <Card.Text>
          $115.00
        </Card.Text>
        <Button variant="primary">Buy now</Button>
      </Card.Body>
    </Card>
     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://shop.bulls.com/cdn/shop/files/BULLMS0098A.jpg?v=1767815542" />
      <Card.Body>
        <Card.Title>Chicago Bulls Mitchell & Ness Arctic White Crewneck Sweatshirt</Card.Title>
        <Card.Text>
          $125.00
        </Card.Text>
        <Button variant="primary">Buy now</Button>
      </Card.Body>
    </Card>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://shop.bulls.com/cdn/shop/files/BULLMT0103A.jpg?v=1767815675&width=1445" />
      <Card.Body>
        <Card.Title>Chicago Bulls Mitchell & Ness Thunderstorm T-Shirt</Card.Title>
        <Card.Text>
          $59.00
        </Card.Text>
        <Button variant="primary">Buy now</Button>
      </Card.Body>
    </Card>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://shop.bulls.com/cdn/shop/files/BULLMH0134A.jpg?v=1769622907" />
      <Card.Body>
        <Card.Title>Chicago Bulls Mitchell & Ness Blue Gleam Pro Snapback</Card.Title>
        <Card.Text>
          $40.00
        </Card.Text>
        <Button variant="primary">Buy now</Button>
      </Card.Body>
    </Card>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://shop.bulls.com/cdn/shop/files/BULLMH001800C.jpg?v=1694190482&width=1445" />
      <Card.Body>
        <Card.Title>Chicago Bulls Mitchell & Ness Collegiate Pro Snapback</Card.Title>
        <Card.Text>
          $35.00
        </Card.Text>
        <Button variant="primary">Buy now</Button>
      </Card.Body>
    </Card>
    </div>
    </>
  )
}

export default ShopPage
