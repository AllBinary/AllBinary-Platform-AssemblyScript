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

@global export class EndLevelTouchButtonsBuilder extends TouchButtonsListBuilder {

    jclassName(): string {
        return "org.allbinary.input.motion.button.EndLevelTouchButtonsBuilder";
    }
    logUtil: LogUtil | null = null;

    jfields_EndLevelTouchButtonsBuilder(): void {
    this.logUtil = LogUtil.getInstance();
    }

    jinit_EndLevelTouchButtonsBuilder_0(): EndLevelTouchButtonsBuilder {
        super.jinit_TouchButtonsListBuilder_0();
        this.jfields_EndLevelTouchButtonsBuilder();
        return this;
    }
    

    getList(): BasicArrayList | null {
        do {
            this.logUtil!.putF(this.commonStrings!.START, this, this.commonStrings!.CONSTRUCTOR); if (JThrowable.pending !== null) break;
            let list: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break;
            list!.addAllList(new BasicTouchButtonsBuilder().jinit_BasicTouchButtonsBuilder_0()!.getList()); if (JThrowable.pending !== null) break;
            list!.addAllList(new BuildingScrollTouchButtonsBuilder().jinit_BuildingScrollTouchButtonsBuilder_0()!.getList()); if (JThrowable.pending !== null) break;
            list!.addAllList(new UpgradeDowngradeTouchButtonsBuilder().jinit_UpgradeDowngradeTouchButtonsBuilder_0()!.getList()); if (JThrowable.pending !== null) break;
            this.addList(list); if (JThrowable.pending !== null) break;
            return list;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.CONSTRUCTOR, e); if (JThrowable.pending !== null) return null;
            return BasicArrayListUtil.getInstance()!.getImmutableInstance();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

