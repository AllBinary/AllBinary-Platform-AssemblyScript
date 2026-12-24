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
// package org.allbinary.animation
// import javax.microedition.lcdui.Graphics

@global export class NullIndexedAnimationInner extends NullIndexedAnimation {

    jclassName(): string {
        return "org.allbinary.animation.NullIndexedAnimationInner";
    }
    

    jinit_NullIndexedAnimationInner_0(): NullIndexedAnimationInner {
        if (JThrowable.pending !== null) return this;
        super.jinit_NullIndexedAnimation_1(new IndexedAnimationBehavior().jinit_IndexedAnimationBehavior_2(1, 250)); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
    }
}

