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
// package org.allbinary.game.displayable.canvas
// import org.allbinary.canvas.Processor

@global export class EndLevelIntermissionProcessor extends Processor {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.EndLevelIntermissionProcessor";
    }
    gameCanvas: AllBinaryGameCanvas | null = null;

    jfields_EndLevelIntermissionProcessor(): void {
    
    }
    

    jinit_EndLevelIntermissionProcessor_1(gameCanvas: AllBinaryGameCanvas | null): EndLevelIntermissionProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_Processor_0();
        this.jfields_EndLevelIntermissionProcessor();
        this.gameCanvas = gameCanvas;
        return this;
    }
    

    process(): void {
        if (JThrowable.pending !== null) return;
        this.gameCanvas!.processEndLevelIntermissionGameState(); if (JThrowable.pending !== null) return;
    }
}

