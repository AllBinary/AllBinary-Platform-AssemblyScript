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
// package org.allbinary.game.layer
// import java.util.Enumeration
// import org.allbinary.layer.Layer
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.EnumerationUtil

@global export class LevelLayersFinder extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.LevelLayersFinder";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LevelLayersFinder.jclinitDone) return;
        const jsaved = JThrowable.take(); LevelLayersFinder.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LevelLayersFinder.jclinitDone = true;
        LevelLayersFinder.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LevelLayersFinder | null = null;
    static get instance(): LevelLayersFinder | null {
        LevelLayersFinder.jclinit();
        return LevelLayersFinder.jv_instance;
    }
    static set instance(value: LevelLayersFinder | null) {
        LevelLayersFinder.jclinit();
        LevelLayersFinder.jv_instance = value;
    }
    static jclinit_instance(): void {
        LevelLayersFinder.jv_instance = new LevelLayersFinder().jinit_LevelLayersFinder_0();
    }
    enumerationUtil: EnumerationUtil | null = null;

    jfields_LevelLayersFinder(): void {
    this.enumerationUtil = EnumerationUtil.getInstance();
    }

    jinit_LevelLayersFinder_0(): LevelLayersFinder {
        super.jinit_JObject_0();
        this.jfields_LevelLayersFinder();
        return this;
    }
    

    static getInstance(): LevelLayersFinder | null {
        return LevelLayersFinder.instance;
    }
    

    get(hashtable: ABHashtable | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let smallIntegerSingletonFactory: SmallIntegerSingletonFactory | null = SmallIntegerSingletonFactory.getInstance(); if (JThrowable.pending !== null) return null;
        let list: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let enumeration: JEnumeration | null = changetype<JEnumeration | null>(hashtable!.keys()); if (JThrowable.pending !== null) return null;
        let layerHashtableCanBeNull: ABHashtable | null = null;
        let integerCanBeNull: JInteger | null = null;
        let cachedIntegerCanBeNull: JInteger | null = null;
        while ((this.enumerationUtil!.hasMoreElements(enumeration)) && JThrowable.pending === null) {
            { const jt = changetype<ABHashtable | null>(hashtable!.get(changetype<Object | null>(this.enumerationUtil!.nextElement(enumeration)))); if (JThrowable.pending !== null) return null; layerHashtableCanBeNull = jt; }; if (JThrowable.pending !== null) return null;
            { const jt = changetype<JInteger | null>(layerHashtableCanBeNull!.get(changetype<Object | null>(Layer.ID))); if (JThrowable.pending !== null) return null; integerCanBeNull = jt; }; if (JThrowable.pending !== null) return null;
            { const jt = smallIntegerSingletonFactory!.getAt(integerCanBeNull!.intValue()); if (JThrowable.pending !== null) return null; cachedIntegerCanBeNull = jt; }; if (JThrowable.pending !== null) return null;
            if (!list!.contains(cachedIntegerCanBeNull)) { if (JThrowable.pending !== null) return null;
                list!.add(cachedIntegerCanBeNull); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return list;
    }
}

