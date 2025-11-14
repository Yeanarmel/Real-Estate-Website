import React, { useState } from 'react'
import {
    Accordion,
    AccordionItem,
    AccordionItemHeading,
    AccordionItemButton,
    AccordionItemPanel,
    AccordionItemState
} from 'react-accessible-accordion'
import "react-accessible-accordion/dist/fancy-example.css";
import { MdOutlineArrowDropDown } from 'react-icons/md'
import './Value.css'
import data from '../../utils/accordion';

const Value = () => {
  return (
    <section className="v-wrapper">
        <div className="padding innerWidth flexCenter v-container">
            {/* LEFT SIDE*/}
            <div className="v-left">
                <div className="image-container">
                    <img src="./value.png" alt="" />
                </div>
            </div>

            {/* right SIDE*/}
            <div className="flexColStart v-right">
                <span className='orangeText'>Our Value</span>
                <span className='primaryText'>Value We Give To You</span>
                <span className='secondaryText'>Connect directly with landlords, no agents needed.<br/>
                Simple, transparent renting starts here.</span>

                <Accordion className='accordion' allowMultipleExpanded={false} preExpanded={[0]}>
                  {data.map((item, i) => {
                    return (
                      <AccordionItem className={'accordionItem  ${className}'} key={i} uuid={i}>
                        <AccordionItemHeading>
                          <AccordionItemButton className='flexCenter accordionButton'>
                            <AccordionItemState>
                              {({expanded}) => (
                                <div className={`flexCenter icon ${expanded ? "expanded" : "collapsed"}`}>
                                  {item.icon}
                                </div>
                              )}
                            </AccordionItemState>
                            <span className="primaryText">{item.heading}</span>
                            <div className="flexCenter icon">
                              <MdOutlineArrowDropDown size={20} />
                            </div>
                          </AccordionItemButton>
                        </AccordionItemHeading>
                        <AccordionItemPanel>
                          <p className='secondaryText'>{item.detail}</p>
                        </AccordionItemPanel>
                      </AccordionItem>
                    )
                  })}
                </Accordion>
            </div>
        </div>
    </section>
  )
}

export default Value