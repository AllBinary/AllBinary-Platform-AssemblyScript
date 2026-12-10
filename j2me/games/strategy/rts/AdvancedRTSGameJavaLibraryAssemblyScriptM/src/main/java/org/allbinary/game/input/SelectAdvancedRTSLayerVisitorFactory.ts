/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// import org.allbinary.logic.util.visitor.Visitor

@global export class SelectAdvancedRTSLayerVisitorFactory extends JObject implements SelectRTSLayerVisitorFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.input.SelectAdvancedRTSLayerVisitorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SelectAdvancedRTSLayerVisitorFactory.jclinitDone) return;
        SelectAdvancedRTSLayerVisitorFactory.jclinitDone = true;
        SelectAdvancedRTSLayerVisitorFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SelectAdvancedRTSLayerVisitorFactory | null = null;
    static get instance(): SelectAdvancedRTSLayerVisitorFactory | null {
        SelectAdvancedRTSLayerVisitorFactory.jclinit();
        return SelectAdvancedRTSLayerVisitorFactory.jv_instance;
    }
    static set instance(value: SelectAdvancedRTSLayerVisitorFactory | null) {
        SelectAdvancedRTSLayerVisitorFactory.jclinit();
        SelectAdvancedRTSLayerVisitorFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        SelectAdvancedRTSLayerVisitorFactory.jv_instance = new SelectAdvancedRTSLayerVisitorFactory().jinit_SelectAdvancedRTSLayerVisitorFactory_0();
    }
    

    static getInstance(): SelectAdvancedRTSLayerVisitorFactory | null {
        return SelectAdvancedRTSLayerVisitorFactory.instance;
    }
    

    jinit_SelectAdvancedRTSLayerVisitorFactory_0(): SelectAdvancedRTSLayerVisitorFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    create(selectedRTSLayersPlayerGameInput: SelectedRTSLayersPlayerGameInput | null): Visitor | null {
        return new SelectAdvancedRTSLayerVisitor().jinit_SelectAdvancedRTSLayerVisitor_1(selectedRTSLayersPlayerGameInput);
    }
}

