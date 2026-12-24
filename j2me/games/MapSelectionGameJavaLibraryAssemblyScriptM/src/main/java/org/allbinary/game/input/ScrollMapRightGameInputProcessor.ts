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
// package org.allbinary.game.input
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.layer.AllBinaryLayerManager

@global export class ScrollMapRightGameInputProcessor extends ScrollMapGameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.input.ScrollMapRightGameInputProcessor";
    }
    

    jinit_ScrollMapRightGameInputProcessor_1(scrollMapPlayerGameInput: ScrollMapPlayerGameInput | null): ScrollMapRightGameInputProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_ScrollMapGameInputProcessor_1(scrollMapPlayerGameInput);
        return this;
    }
    

    processEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
        if (JThrowable.pending !== null) return;
        this.scrollMapPlayerGameInput!.right(); if (JThrowable.pending !== null) return;
    }
}

