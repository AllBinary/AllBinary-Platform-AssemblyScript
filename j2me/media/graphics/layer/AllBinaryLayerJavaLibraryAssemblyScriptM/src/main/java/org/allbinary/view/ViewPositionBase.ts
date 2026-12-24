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
// package org.allbinary.view
// import org.allbinary.graphics.GPoint

@global export class ViewPositionBase extends GPoint {

    jclassName(): string {
        return "org.allbinary.view.ViewPositionBase";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ViewPositionBase.jclinitDone) return;
        const jsaved = JThrowable.take(); ViewPositionBase.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ViewPositionBase.jclinitDone = true;
        ViewPositionBase.jclinit_NULL_VIEW_POSITION(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_VIEW_POSITION: ViewPositionBase | null = null;
    static get NULL_VIEW_POSITION(): ViewPositionBase | null {
        ViewPositionBase.jclinit();
        return ViewPositionBase.jv_NULL_VIEW_POSITION;
    }
    static set NULL_VIEW_POSITION(value: ViewPositionBase | null) {
        ViewPositionBase.jclinit();
        ViewPositionBase.jv_NULL_VIEW_POSITION = value;
    }
    static jclinit_NULL_VIEW_POSITION(): void {
        ViewPositionBase.jv_NULL_VIEW_POSITION = new ViewPositionBase().jinit_ViewPositionBase_3(0, 0, 0);
    }
    

    jinit_ViewPositionBase_3(x: i32, y: i32, z: i32): ViewPositionBase {
        if (JThrowable.pending !== null) return this;
        super.jinit_GPoint_3(x, y, z);
        return this;
    }
    

    getX2(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getX();
    }
    

    getY2(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getY();
    }
    

    getZ2(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getZ();
    }
    

    setAllbinaryLayer(allbinaryLayer: Object | null): void {
    }
}

