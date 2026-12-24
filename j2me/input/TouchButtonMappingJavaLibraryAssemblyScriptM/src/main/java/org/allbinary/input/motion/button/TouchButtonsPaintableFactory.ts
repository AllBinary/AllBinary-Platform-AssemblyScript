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
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.paint.Paintable

@global export class TouchButtonsPaintableFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonsPaintableFactory";
    }

    jinit_TouchButtonsPaintableFactory_0(): TouchButtonsPaintableFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance1(basicColor: BasicColor | null): Paintable | null {
        if (JThrowable.pending !== null) return null;
        return new TouchButtonsPaintable().jinit_TouchButtonsPaintable_1(basicColor);
    }
}

