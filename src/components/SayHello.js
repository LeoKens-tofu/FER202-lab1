import React, { Component } from "react";
import { Person } from "../models/Person";
export const SayHello = (props) => {
  const {name, age} = props;
  const person = new Person(name, age);
  return (
    <>
      <p>{person.sayHello()}</p>
    </>
  )
}