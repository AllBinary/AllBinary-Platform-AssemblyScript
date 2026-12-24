/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.graphics

@global export class CustomGPoint extends GPoint {

    jclassName(): string {
        return "org.allbinary.graphics.CustomGPoint";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CustomGPoint.jclinitDone) return;
        const jsaved = JThrowable.take(); CustomGPoint.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CustomGPoint.jclinitDone = true;
        CustomGPoint.jclinit_NULL_CUSTOM_POINT(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_CUSTOM_POINT: CustomGPoint | null = null;
    static get NULL_CUSTOM_POINT(): CustomGPoint | null {
        CustomGPoint.jclinit();
        return CustomGPoint.jv_NULL_CUSTOM_POINT;
    }
    static set NULL_CUSTOM_POINT(value: CustomGPoint | null) {
        CustomGPoint.jclinit();
        CustomGPoint.jv_NULL_CUSTOM_POINT = value;
    }
    static jclinit_NULL_CUSTOM_POINT(): void {
        CustomGPoint.jv_NULL_CUSTOM_POINT = new CustomGPoint().jinit_CustomGPoint_3(0, 0, 0);
    }
    cx: i32 = 0;
    cy: i32 = 0;
    cz: i32 = 0;

    jfields_CustomGPoint(): void {
    this.cx = 0;
    this.cy = 0;
    this.cz = 0;
    }
    

    static getInstance1(point: GPoint | null): CustomGPoint | null {
        if (JThrowable.pending !== null) return null;
        return new CustomGPoint().jinit_CustomGPoint_3(point!.getX(), point!.getY(), point!.getZ());
    }
    

    static getInstance3(x: i32, y: i32): CustomGPoint | null {
        if (JThrowable.pending !== null) return null;
        return new CustomGPoint().jinit_CustomGPoint_3(x, y, 3);
    }
    

    jinit_CustomGPoint_3(x: i32, y: i32, z: i32): CustomGPoint {
        if (JThrowable.pending !== null) return this;
        super.jinit_GPoint_3(x, y, z);
        this.jfields_CustomGPoint();
        return this;
    }
    

    setX(x: i32): void {
        if (JThrowable.pending !== null) return;
        this.cx = x;
    }
    

    getX(): i32 {
        return this.cx;
    }
    

    setY(y: i32): void {
        if (JThrowable.pending !== null) return;
        this.cy = y;
    }
    

    getY(): i32 {
        return this.cy;
    }
    

    setZ(z: i32): void {
        if (JThrowable.pending !== null) return;
        this.cz = z;
    }
    

    getZ(): i32 {
        return this.cz;
    }
}

