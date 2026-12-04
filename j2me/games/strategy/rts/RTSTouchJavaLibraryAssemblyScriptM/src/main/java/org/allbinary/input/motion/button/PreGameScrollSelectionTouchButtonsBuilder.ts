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
// import org.allbinary.util.BasicArrayListUtil
// import org.allbinary.logic.communication.log.LogUtil

@global export class PreGameScrollSelectionTouchButtonsBuilder extends BaseTouchInput {

    jclassName(): string {
        return "org.allbinary.input.motion.button.PreGameScrollSelectionTouchButtonsBuilder";
    }
    logUtil: LogUtil | null = null;

    jfields_PreGameScrollSelectionTouchButtonsBuilder(): void {
    this.logUtil = LogUtil.getInstance();
    }

    jinit_PreGameScrollSelectionTouchButtonsBuilder_0(): PreGameScrollSelectionTouchButtonsBuilder {
        super.jinit_BaseTouchInput_0();
        this.jfields_PreGameScrollSelectionTouchButtonsBuilder();
        return this;
    }
    

    getList(): BasicArrayList | null {
        do {
            this.logUtil!.putF(this.commonStrings!.START, this, this.commonStrings!.GET_LIST); if (JThrowable.pending !== null) break;
            let list: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break;
            let touchButtonLocationHelper: TouchButtonLocationHelper | null = new TouchButtonLocationHelper().jinit_TouchButtonLocationHelper_0(); if (JThrowable.pending !== null) break;
            let commonButtons: CommonButtons | null = CommonButtons.getInstance(); if (JThrowable.pending !== null) break;
            let basicTouchButtonCellPositionFactory: BasicTouchButtonCellPositionFactory | null = new BasicTouchButtonCellPositionFactory().jinit_BasicTouchButtonCellPositionFactory_0(); if (JThrowable.pending !== null) break;
            let LEFT: TouchButton | null = TouchButton.createButton(BasicTouchInputFactory.getInstance()!.LEFT, TouchButtonStrafeLeftResource.getInstance(), commonButtons!.NORMAL_BUTTON, basicTouchButtonCellPositionFactory!.TOP_LEFT, touchButtonLocationHelper!.getColumnsRemainderHalf(), touchButtonLocationHelper!.getRowsRemainderHalf()); if (JThrowable.pending !== null) break;
            let RIGHT: TouchButton | null = TouchButton.createButton(BasicTouchInputFactory.getInstance()!.RIGHT, TouchButtonStrafeRightResource.getInstance(), commonButtons!.NORMAL_BUTTON, basicTouchButtonCellPositionFactory!.TOP_RIGHT, touchButtonLocationHelper!.getColumnsRemainderHalf(), touchButtonLocationHelper!.getRowsRemainderHalf()); if (JThrowable.pending !== null) break;
            let START: TouchButton | null = TouchButton.createButton(BasicTouchInputFactory.getInstance()!.SPECIAL_BUTTON_FIVE, TouchButtonStartResource.getInstance(), commonButtons!.NORMAL_BUTTON, basicTouchButtonCellPositionFactory!.BOTTOM_RIGHT, touchButtonLocationHelper!.getColumnsRemainderHalf(), touchButtonLocationHelper!.getRowsRemainderHalf()); if (JThrowable.pending !== null) break;
            list!.add(LEFT); if (JThrowable.pending !== null) break;
            list!.add(RIGHT); if (JThrowable.pending !== null) break;
            list!.add(START); if (JThrowable.pending !== null) break;
            return list;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.GET_LIST, e); if (JThrowable.pending !== null) return null;
            return BasicArrayListUtil.getInstance()!.getImmutableInstance();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

