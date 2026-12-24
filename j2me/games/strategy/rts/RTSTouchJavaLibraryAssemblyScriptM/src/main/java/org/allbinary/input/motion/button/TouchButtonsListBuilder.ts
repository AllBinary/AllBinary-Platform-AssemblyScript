/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2007 AllBinary 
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
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class TouchButtonsListBuilder extends BaseTouchInput {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonsListBuilder";
    }
    baseTouchInputList: BasicArrayList | null = null;

    jfields_TouchButtonsListBuilder(): void {
    this.baseTouchInputList = new BasicArrayListD().jinit_BasicArrayListD_0();
    }

    jinit_TouchButtonsListBuilder_0(): TouchButtonsListBuilder {
        super.jinit_BaseTouchInput_0();
        this.jfields_TouchButtonsListBuilder();
        return this;
    }
    

    addList(list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = this.baseTouchInputList!.size(); if (JThrowable.pending !== null) return;
        let baseTouchInput: BaseTouchInput | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = changetype<BaseTouchInput | null>(this.baseTouchInputList!.get(index)); if (JThrowable.pending !== null) return; baseTouchInput = jt; }; if (JThrowable.pending !== null) return;
            list!.addAllList(baseTouchInput!.getList()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    add(baseTouchInput: BaseTouchInput | null): void {
        if (JThrowable.pending !== null) return;
        this.baseTouchInputList!.add(baseTouchInput); if (JThrowable.pending !== null) return;
    }
}

