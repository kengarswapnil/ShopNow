import React, { useContext, useState } from 'react'
import Hero from '../../components/Hero'
import Catrgory from '../../components/Catrgory'
import Sell from '../../components/Sell'
import { ThemeContext } from '../../context/ThemeProvider'

const Dashborad = () => {

  const {theme,ToggleBtn} = useContext(ThemeContext)

  return (
    <div >
      <Hero/>
      <Catrgory/>
      <Sell/>
    </div>
  )
}

export default Dashborad
