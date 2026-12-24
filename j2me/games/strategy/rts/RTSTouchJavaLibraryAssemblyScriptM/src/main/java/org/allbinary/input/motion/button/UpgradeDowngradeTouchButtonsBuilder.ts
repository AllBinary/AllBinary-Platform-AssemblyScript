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
// import org.allbinary.game.input.resource.TouchButtonDowngradeResource
// import org.allbinary.game.input.resource.TouchButtonUpgradeResource
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.graphics.CellPositionFactory

@global export class UpgradeDowngradeTouchButtonsBuilder extends BaseTouchInput {

    jclassName(): string {
        return "org.allbinary.input.motion.button.UpgradeDowngradeTouchButtonsBuilder";
    }
    logUtil: LogUtil | null = null;

    jfields_UpgradeDowngradeTouchButtonsBuilder(): void {
    this.logUtil = LogUtil.getInstance();
    }

    jinit_UpgradeDowngradeTouchButtonsBuilder_0(): UpgradeDowngradeTouchButtonsBuilder {
        super.jinit_BaseTouchInput_0();
        this.jfields_UpgradeDowngradeTouchButtonsBuilder();
        return this;
    }
    

    getList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        do {
            jnn(this.logUtil).putF(jnn(this.commonStrings).START, this, jnn(this.commonStrings).CONSTRUCTOR); if (JThrowable.pending !== null) break;
            let list: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break;
            let touchButtonLocationHelper: TouchButtonLocationHelper | null = new TouchButtonLocationHelper().jinit_TouchButtonLocationHelper_0(); if (JThrowable.pending !== null) break;
            let cellPositionFactory: CellPositionFactory | null = CellPositionFactory.getInstance(); if (JThrowable.pending !== null) break;
            let basicTouchButtonCellPositionFactory: BasicTouchButtonCellPositionFactory | null = new BasicTouchButtonCellPositionFactory().jinit_BasicTouchButtonCellPositionFactory_0(); if (JThrowable.pending !== null) break;
            if (jnn(basicTouchButtonCellPositionFactory).SECOND_FROM_TOP_LEFT != jnn(cellPositionFactory).NONE && jnn(basicTouchButtonCellPositionFactory).SECOND_FROM_TOP_RIGHT != jnn(cellPositionFactory).NONE) { if (JThrowable.pending !== null) break;
                let commonButtons: CommonButtons | null = CommonButtons.getInstance(); if (JThrowable.pending !== null) break;
                let UP: TouchButton | null = TouchButton.createButton(jnn(BasicTouchInputFactory.getInstance()).SPECIAL_BUTTON_TWO, TouchButtonUpgradeResource.getInstance(), jnn(commonButtons).NORMAL_BUTTON, jnn(basicTouchButtonCellPositionFactory).SECOND_FROM_TOP_LEFT, jnn(touchButtonLocationHelper).getColumnsRemainderHalf(), jnn(touchButtonLocationHelper).getRowsRemainderHalf()); if (JThrowable.pending !== null) break;
                let DOWN: TouchButton | null = TouchButton.createButton(jnn(BasicTouchInputFactory.getInstance()).SPECIAL_BUTTON_ONE, TouchButtonDowngradeResource.getInstance(), jnn(commonButtons).NORMAL_BUTTON, jnn(basicTouchButtonCellPositionFactory).SECOND_FROM_TOP_RIGHT, jnn(touchButtonLocationHelper).getColumnsRemainderHalf(), jnn(touchButtonLocationHelper).getRowsRemainderHalf()); if (JThrowable.pending !== null) break;
                jnn(list).add(UP); if (JThrowable.pending !== null) break;
                jnn(list).add(DOWN); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            return list;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.CONSTRUCTOR, e); if (JThrowable.pending !== null) return null;
            return jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

