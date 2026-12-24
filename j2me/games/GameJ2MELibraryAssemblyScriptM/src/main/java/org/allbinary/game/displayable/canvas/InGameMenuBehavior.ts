/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// import org.allbinary.graphics.displayable.event.DisplayChangeEvent

@global export class InGameMenuBehavior extends BaseMenuBehavior {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.InGameMenuBehavior";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (InGameMenuBehavior.jclinitDone) return;
        const jsaved = JThrowable.take(); InGameMenuBehavior.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        InGameMenuBehavior.jclinitDone = true;
        InGameMenuBehavior.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: InGameMenuBehavior | null = null;
    static get instanceC(): InGameMenuBehavior | null {
        InGameMenuBehavior.jclinit();
        return InGameMenuBehavior.jv_instanceC;
    }
    static set instanceC(value: InGameMenuBehavior | null) {
        InGameMenuBehavior.jclinit();
        InGameMenuBehavior.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        InGameMenuBehavior.jv_instanceC = new InGameMenuBehavior().jinit_InGameMenuBehavior_0();
    }

    jinit_InGameMenuBehavior_0(): InGameMenuBehavior {
        super.jinit_BaseMenuBehavior_0();
        return this;
    }
    

    static getInstance(): InGameMenuBehavior | null {
        return InGameMenuBehavior.instanceC;
    }
    

    onDisplayChangeEvent(allBinaryGameCanvas: AllBinaryGameCanvas | null, displayChangeEvent: DisplayChangeEvent | null): void {
        if (JThrowable.pending !== null) return;
        allBinaryGameCanvas!.updateMenuFromEvent(displayChangeEvent); if (JThrowable.pending !== null) return;
    }
    

    initSpecialPaint(allBinaryGameCanvas: AllBinaryGameCanvas | null): void {
        if (JThrowable.pending !== null) return;
        allBinaryGameCanvas!.setNonBotPaintableP(new GameCanvasNonBotPaintable().jinit_GameCanvasNonBotPaintable_1(allBinaryGameCanvas)); if (JThrowable.pending !== null) return;
    }
    

    initMenu(allBinaryGameCanvas: AllBinaryGameCanvas | null): void {
        if (JThrowable.pending !== null) return;
        allBinaryGameCanvas!.initMenu2(); if (JThrowable.pending !== null) return;
    }
    

    updateMenu(allBinaryGameCanvas: AllBinaryGameCanvas | null): void {
        if (JThrowable.pending !== null) return;
        allBinaryGameCanvas!.initMenu2(); if (JThrowable.pending !== null) return;
    }
    

    popupMenu(allBinaryGameCanvas: AllBinaryGameCanvas | null): void {
        if (JThrowable.pending !== null) return;
        allBinaryGameCanvas!.popupMenu2(); if (JThrowable.pending !== null) return;
    }
    

    closeMenu(allBinaryGameCanvas: AllBinaryGameCanvas | null): void {
        if (JThrowable.pending !== null) return;
        allBinaryGameCanvas!.closeMenu2(); if (JThrowable.pending !== null) return;
    }
}

