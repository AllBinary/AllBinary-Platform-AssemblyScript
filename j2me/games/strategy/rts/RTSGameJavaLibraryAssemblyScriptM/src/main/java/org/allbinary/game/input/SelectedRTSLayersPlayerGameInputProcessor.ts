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

@global export class SelectedRTSLayersPlayerGameInputProcessor extends GameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.input.SelectedRTSLayersPlayerGameInputProcessor";
    }
    selectedRTSLayersPlayerGameInput: SelectedRTSLayersPlayerGameInput | null = null;

    jfields_SelectedRTSLayersPlayerGameInputProcessor(): void {
    
    }
    

    jinit_SelectedRTSLayersPlayerGameInputProcessor_1(selectedRTSLayersPlayerGameInput: SelectedRTSLayersPlayerGameInput | null): SelectedRTSLayersPlayerGameInputProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_GameInputProcessor_0();
        this.jfields_SelectedRTSLayersPlayerGameInputProcessor();
        this.selectedRTSLayersPlayerGameInput = selectedRTSLayersPlayerGameInput;
        return this;
    }
}

