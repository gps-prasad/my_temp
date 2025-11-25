"use client"
import RecordPage from '@/app/(Pages)/List/[recordId]/_components/record'
import React from 'react'
import { RecordProvider } from './_context';

export default function Record() {
  return (
    <RecordProvider>
     <RecordPage/> 
    </RecordProvider>
  )
}
