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
// import org.allbinary.graphics.displayable.DisplayInfoSingleton

@global export class CenterStaticViewPositionFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.view.CenterStaticViewPositionFactory";
    }
    

    jinit_CenterStaticViewPositionFactory_0(): CenterStaticViewPositionFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance1(z: i32): ViewPositionBase | null {
        if (JThrowable.pending !== null) return null;
        let displayInfoSingleton: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return null;
        return new StaticViewPosition().jinit_StaticViewPosition_3((displayInfoSingleton!.getLastWidth() >> 1), (displayInfoSingleton!.getLastHeight() >> 1), z);
    }
}

