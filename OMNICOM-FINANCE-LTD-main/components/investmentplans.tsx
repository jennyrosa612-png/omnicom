import React from 'react'
import './investmentplans.css'
import Link from 'next/link'

const InvestmentPlans = () => {
  return (
    <div className="m-4 flex flex-col  items-center gap-4 ">
      <h1 className='text-center text-xl md:text-2xl font-serif text-black m-2'>Choose Your Investment Plan</h1>
      <div className="flex flex-col md:flex-row items-center justify-center">
    <div className="pack-container">
      <div className="header">
        <p className="title">
          PROFIT-GUARD
        </p>
        <div className="price-container">
          <span>$</span>100
          <span>/Day</span>
        </div>
      </div>
      <div>
        <ul className="lists">
          <li className="list">
            <span>
              <svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12.75l6 6 9-13.5" stroke-linejoin="round" stroke-linecap="round"></path>
              </svg>
            </span>
            <p>
              Minimum: $100
            </p>
          </li>
          <li className="list">
            <span>
              <svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12.75l6 6 9-13.5" stroke-linejoin="round" stroke-linecap="round"></path>
              </svg>
            </span>
            <p>
             Maximum: $5000
            </p>
          </li>
          <li className="list">
            <span>
              <svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12.75l6 6 9-13.5" stroke-linejoin="round" stroke-linecap="round"></path>
              </svg>
            </span>
            <p>
              Roi: 3%
            </p>
          </li>
          <li className="list">
            <span>
              <svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12.75l6 6 9-13.5" stroke-linejoin="round" stroke-linecap="round"></path>
              </svg>
            </span>
            <p>
              Total Profit: 9%
            </p>
          </li>
          <li className="list">
            <span>
              <svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12.75l6 6 9-13.5" stroke-linejoin="round" stroke-linecap="round"></path>
              </svg>
            </span>
            <p>
              Duration: 3 Days
            </p>
          </li>
        </ul>
      </div>
      <div className="button-container">
      <Link href='/investment'>
        <button type="button" className='hover:bg-yellow-500'>
          Invest Now
        </button>
        </Link>
      </div>
    </div>
    <div className="m-4"> 
    <div className="pack-container">
      <div className="header">
        <p className="title">
          WEALTH-GUARD
        </p>
        <div className="price-container">
          <span>$</span>3000
          <span>/Day</span>
        </div>
      </div>
      <div>
        <ul className="lists">
          <li className="list">
            <span>
              <svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12.75l6 6 9-13.5" stroke-linejoin="round" stroke-linecap="round"></path>
              </svg>
            </span>
            <p>
              Minimum: $3000
            </p>
          </li>
          <li className="list">
            <span>
              <svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12.75l6 6 9-13.5" stroke-linejoin="round" stroke-linecap="round"></path>
              </svg>
            </span>
            <p>
             Maximum: Unlimited
            </p>
          </li>
          <li className="list">
            <span>
              <svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12.75l6 6 9-13.5" stroke-linejoin="round" stroke-linecap="round"></path>
              </svg>
            </span>
            <p>
              Roi: 5%
            </p>
          </li>
          <li className="list">
            <span>
              <svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12.75l6 6 9-13.5" stroke-linejoin="round" stroke-linecap="round"></path>
              </svg>
            </span>
            <p>
              Total Profit: 35%
            </p>
          </li>
          <li className="list">
            <span>
              <svg aria-hidden="true" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 12.75l6 6 9-13.5" stroke-linejoin="round" stroke-linecap="round"></path>
              </svg>
            </span>
            <p>
              Duration: 7 Days
            </p>
          </li>
        </ul>
      </div>
      <div className="button-container">
        <Link href='/investment'>
        <button type="button" className='hover:bg-yellow-500'>
          Invest Now
        </button>
        </Link>
      </div>
    </div>
    </div>
    </div>
    </div>
  )
}

export default InvestmentPlans