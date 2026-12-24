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

@global export class ScrollMapDownGameInputProcessor extends ScrollMapGameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.input.ScrollMapDownGameInputProcessor";
    }
    

    jinit_ScrollMapDownGameInputProcessor_1(scrollMapPlayerGameInput: ScrollMapPlayerGameInput | null): ScrollMapDownGameInputProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_ScrollMapGameInputProcessor_1(scrollMapPlayerGameInput);
        return this;
    }
    

    processEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
        if (JThrowable.pending !== null) return;
        this.scrollMapPlayerGameInput!.down(); if (JThrowable.pending !== null) return;
    }
}

