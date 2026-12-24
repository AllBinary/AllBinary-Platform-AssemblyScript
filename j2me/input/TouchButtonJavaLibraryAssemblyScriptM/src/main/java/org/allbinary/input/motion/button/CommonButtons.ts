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
// package org.allbinary.input.motion.button
// import org.allbinary.graphics.PointFactory
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.displayable.DisplayInfoSingleton

@global export class CommonButtons extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.button.CommonButtons";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CommonButtons.jclinitDone) return;
        const jsaved = JThrowable.take(); CommonButtons.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CommonButtons.jclinitDone = true;
        CommonButtons.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: CommonButtons | null = null;
    static get instance(): CommonButtons | null {
        CommonButtons.jclinit();
        return CommonButtons.jv_instance;
    }
    static set instance(value: CommonButtons | null) {
        CommonButtons.jclinit();
        CommonButtons.jv_instance = value;
    }
    static jclinit_instance(): void {
        CommonButtons.jv_instance = new CommonButtons().jinit_CommonButtons_0();
    }
    STANDARD_BUTTON_SIZE: i32 = 0;
    NORMAL_BUTTON: Rectangle | null = null;
    LARGE_BUTTON: Rectangle | null = null;

    jfields_CommonButtons(): void {
    
    
    
    }
    

    static getInstance(): CommonButtons | null {
        return CommonButtons.instance;
    }
    

    jinit_CommonButtons_0(): CommonButtons {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_CommonButtons();
        let displayInfo: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return this;
        let commonButtonSize: i32 = 128;
        while (commonButtonSize > 64) {
            let totalColumns: i32 = jidiv(<i32>(displayInfo!.getLastWidth()), <i32>(commonButtonSize)); if (JThrowable.pending !== null) return this;
            let totalRows: i32 = jidiv(<i32>(displayInfo!.getLastHeight()), <i32>(commonButtonSize)); if (JThrowable.pending !== null) return this;
            let max_: i32 = totalColumns;
            if (totalRows > max_) {
                max_ = totalRows;
            }
            if (max_ > 9) {
                break;
            }
            commonButtonSize = commonButtonSize >> 1;
        } if (JThrowable.pending !== null) return this;
        this.STANDARD_BUTTON_SIZE = commonButtonSize;
        { const jt = new Rectangle().jinit_Rectangle_3(jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO, this.STANDARD_BUTTON_SIZE, this.STANDARD_BUTTON_SIZE); if (JThrowable.pending !== null) return this; this.NORMAL_BUTTON = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new Rectangle().jinit_Rectangle_3(jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO, this.STANDARD_BUTTON_SIZE << 1, this.STANDARD_BUTTON_SIZE << 1); if (JThrowable.pending !== null) return this; this.LARGE_BUTTON = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
}

