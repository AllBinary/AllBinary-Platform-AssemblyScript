/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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

@global export class SelectedRTSLayersPlayerUpgradeGameInputProcessor extends SelectedRTSLayersPlayerGameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.input.SelectedRTSLayersPlayerUpgradeGameInputProcessor";
    }
    

    jinit_SelectedRTSLayersPlayerUpgradeGameInputProcessor_1(selectedRTSLayersPlayerGameInput: SelectedRTSLayersPlayerGameInput | null): SelectedRTSLayersPlayerUpgradeGameInputProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_SelectedRTSLayersPlayerGameInputProcessor_1(selectedRTSLayersPlayerGameInput);
        return this;
    }
    

    processEvent(allbinaryLayerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
        if (JThrowable.pending !== null) return;
        this.selectedRTSLayersPlayerGameInput!.upgrade(); if (JThrowable.pending !== null) return;
    }
}

