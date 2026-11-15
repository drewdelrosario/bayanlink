"use client"

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldContent
} from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components//ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useState } from "react"

export function FieldInput({ type }: { type: "login" | "register" }) {
  const [isChecked, setIsChecked] = useState(false)
  const [step, setStep] = useState(1)

  return (
    <FieldSet className="w-full">
      
      {type === "login" ? (
        <>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="username">Username</FieldLabel>
              <Input id="username" type="text" placeholder="Enter your username" />
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input id="password" type="password" placeholder="••••••••" />
            </Field>
            <Field orientation={"horizontal"}>
              <Button className={
                "cursor-pointer py-4 w-full"
              }>Submit</Button>
            </Field>
          </FieldGroup>
          <p className="text-center">Already have an account? <Link href={"/register"} className="hover:underline hover:text-primary text-center">Register</Link></p>
        </>
      ) : (
        step === 1 ? (
          <>
            <FieldGroup className="">
              <FieldGroup className="grid grid-cols-2 gap-2">
                <Field>
                  <FieldLabel htmlFor="first-name">First Name</FieldLabel>
                  <Input id="first-name" placeholder="Jasper" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
                  <Input id="last-name" placeholder="Gooding" />
                </Field>
              </FieldGroup>

              <FieldGroup className="gap-3">
                <Label htmlFor="birthdate" className="">Birthdate</Label>
                <FieldGroup className="grid grid-cols-3 gap-2" id="birthdate">
                  <Field>
                    <Input id="first-name" placeholder="Month" />
                  </Field>
                  <Field>
                    <Input id="last-name" placeholder="Day" />
                  </Field>
                  <Field>
                    <Input id="last-name" placeholder="Year" />
                  </Field>
                </FieldGroup>
              </FieldGroup>
              
              <div>
                <Field>
                  <FieldLabel>Gender</FieldLabel>
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select your gender"/>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={"Male"}>Male</SelectItem>
                      <SelectItem value={"Female"}>Female</SelectItem>
                      <SelectItem value={"Prefer not to say"}>Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              
              <Button
                onClick={() => setStep(2)}
                className={
                  "cursor-pointer h-9"
                }
              >Next</Button>
              <p className="text-center text-sm">Already have an account? <Link href={"/login"} className="hover:underline hover:text-primary text-center">Login</Link></p>
            </FieldGroup>
          </>
        ) : (
          <>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" placeholder="e.g. jasper@example.com" />
              </Field>
              <Field>
                <FieldLabel htmlFor="phone">Phone No.</FieldLabel>
                <div className="relative">
                  <Input id="phone" placeholder="9xxxxxxxxx" className="pl-13" maxLength={10}/>
                  <div className="absolute left-0 top-0 bottom-0 flex items-center px-2 border-r border-input">
                      <p className="-mb-px">+63</p>
                  </div>
                </div>
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input id="password" type="password" placeholder="••••••••" />
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Confirm Password</FieldLabel>
                <Input id="password" type="password" placeholder="••••••••" />
              </Field>
              <Field orientation="horizontal">
                <Checkbox
                  checked={isChecked}
                  onCheckedChange={(status) => setIsChecked(status)}
                />
                <FieldContent>
                  <FieldLabel htmlFor="terms-checkbox-2">
                    Accept terms and conditions
                  </FieldLabel>
                  <FieldDescription>
                    By clicking this checkbox, you agree to the terms and conditions.
                  </FieldDescription>
                </FieldContent>
              </Field>
              <FieldGroup className="grid grid-cols-3 gap-1">
                <Button onClick={() => setStep(1)} variant={"secondary"} className={
                  "cursor-pointer py-4 w-full"
                }>Go back</Button>
                <Button className={
                  "cursor-pointer py-4 col-span-2 w-full"
                }>Submit</Button>
              </FieldGroup>
            </FieldGroup>
            <p className="text-center text-sm">Already have an account? <Link href={"/login"} className="hover:underline hover:text-primary text-center">Login</Link></p>
          </>
        )
        
      )}
    </FieldSet>
  )
}