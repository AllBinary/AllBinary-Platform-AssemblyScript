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
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListUtil

@global export class BasicTouchButtonsBuilder extends BaseTouchInput {

    jclassName(): string {
        return "org.allbinary.input.motion.button.BasicTouchButtonsBuilder";
    }
    logUtil: LogUtil | null = null;

    jfields_BasicTouchButtonsBuilder(): void {
    this.logUtil = LogUtil.getInstance();
    }

    jinit_BasicTouchButtonsBuilder_0(): BasicTouchButtonsBuilder {
        super.jinit_BaseTouchInput_0();
        this.jfields_BasicTouchButtonsBuilder();
        return this;
    }
    

    getList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        do {
            jnn(this.logUtil).putF(jnn(this.commonStrings).START, this, jnn(this.commonStrings).CONSTRUCTOR); if (JThrowable.pending !== null) break;
            let list: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break;
            let commonButtons: CommonButtons | null = CommonButtons.getInstance(); if (JThrowable.pending !== null) break;
            let touchButtonLocationHelper: TouchButtonLocationHelper | null = new TouchButtonLocationHelper().jinit_TouchButtonLocationHelper_0(); if (JThrowable.pending !== null) break;
            let basicTouchButtonCellPositionFactory: BasicTouchButtonCellPositionFactory | null = new BasicTouchButtonCellPositionFactory().jinit_BasicTouchButtonCellPositionFactory_0(); if (JThrowable.pending !== null) break;
            let UP: TouchButton | null = TouchButton.createButton(jnn(BasicTouchInputFactory.getInstance()).UP, TouchButtonUpResource.getInstance(), jnn(commonButtons).NORMAL_BUTTON, jnn(basicTouchButtonCellPositionFactory).SECOND_FROM_BOTTOM_LEFT, jnn(touchButtonLocationHelper).getColumnsRemainderHalf(), jnn(touchButtonLocationHelper).getRowsRemainderHalf()); if (JThrowable.pending !== null) break;
            let DOWN: TouchButton | null = TouchButton.createButton(jnn(BasicTouchInputFactory.getInstance()).DOWN, TouchButtonDownResource.getInstance(), jnn(commonButtons).NORMAL_BUTTON, jnn(basicTouchButtonCellPositionFactory).BOTTOM_LEFT, jnn(touchButtonLocationHelper).getColumnsRemainderHalf(), jnn(touchButtonLocationHelper).getRowsRemainderHalf()); if (JThrowable.pending !== null) break;
            let LEFT: TouchButton | null = TouchButton.createButton(jnn(BasicTouchInputFactory.getInstance()).SPECIAL_BUTTON_FOUR, TouchButtonTurnLeftResource.getInstance(), jnn(commonButtons).NORMAL_BUTTON, jnn(basicTouchButtonCellPositionFactory).BOTTOM_SECOND_FROM_RIGHT, jnn(touchButtonLocationHelper).getColumnsRemainderHalf(), jnn(touchButtonLocationHelper).getRowsRemainderHalf()); if (JThrowable.pending !== null) break;
            let RIGHT: TouchButton | null = TouchButton.createButton(jnn(BasicTouchInputFactory.getInstance()).SPECIAL_BUTTON_THREE, TouchButtonTurnRightResource.getInstance(), jnn(commonButtons).NORMAL_BUTTON, jnn(basicTouchButtonCellPositionFactory).BOTTOM_RIGHT, jnn(touchButtonLocationHelper).getColumnsRemainderHalf(), jnn(touchButtonLocationHelper).getRowsRemainderHalf()); if (JThrowable.pending !== null) break;
            jnn(list).add(UP); if (JThrowable.pending !== null) break;
            jnn(list).add(LEFT); if (JThrowable.pending !== null) break;
            jnn(list).add(RIGHT); if (JThrowable.pending !== null) break;
            jnn(list).add(DOWN); if (JThrowable.pending !== null) break;
            return list;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.GET_LIST, e); if (JThrowable.pending !== null) return null;
            return jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

