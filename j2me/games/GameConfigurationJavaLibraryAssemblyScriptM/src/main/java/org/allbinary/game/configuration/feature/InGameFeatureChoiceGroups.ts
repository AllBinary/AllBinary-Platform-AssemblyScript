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
// package org.allbinary.game.configuration.feature
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList

@global export class InGameFeatureChoiceGroups extends JObject {

    jclassName(): string {
        return "org.allbinary.game.configuration.feature.InGameFeatureChoiceGroups";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (InGameFeatureChoiceGroups.jclinitDone) return;
        const jsaved = JThrowable.take(); InGameFeatureChoiceGroups.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        InGameFeatureChoiceGroups.jclinitDone = true;
        InGameFeatureChoiceGroups.jclinit_gameFeatureChoiceGroupsExclusive(); if (JThrowable.pending !== null) return;
        InGameFeatureChoiceGroups.jclinit_gameFeatureChoiceGroupsMultiple(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_gameFeatureChoiceGroupsExclusive: InGameFeatureChoiceGroups | null = null;
    static get gameFeatureChoiceGroupsExclusive(): InGameFeatureChoiceGroups | null {
        InGameFeatureChoiceGroups.jclinit();
        return InGameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsExclusive;
    }
    static set gameFeatureChoiceGroupsExclusive(value: InGameFeatureChoiceGroups | null) {
        InGameFeatureChoiceGroups.jclinit();
        InGameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsExclusive = value;
    }
    static jclinit_gameFeatureChoiceGroupsExclusive(): void {
        InGameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsExclusive = new InGameFeatureChoiceGroups().jinit_InGameFeatureChoiceGroups_0();
    }
    @lazy static jv_gameFeatureChoiceGroupsMultiple: InGameFeatureChoiceGroups | null = null;
    static get gameFeatureChoiceGroupsMultiple(): InGameFeatureChoiceGroups | null {
        InGameFeatureChoiceGroups.jclinit();
        return InGameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsMultiple;
    }
    static set gameFeatureChoiceGroupsMultiple(value: InGameFeatureChoiceGroups | null) {
        InGameFeatureChoiceGroups.jclinit();
        InGameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsMultiple = value;
    }
    static jclinit_gameFeatureChoiceGroupsMultiple(): void {
        InGameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsMultiple = new InGameFeatureChoiceGroups().jinit_InGameFeatureChoiceGroups_0();
    }
    hashtable: ABHashtable | null = null;

    jfields_InGameFeatureChoiceGroups(): void {
    this.hashtable = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    }
    

    jinit_InGameFeatureChoiceGroups_0(): InGameFeatureChoiceGroups {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_InGameFeatureChoiceGroups();
        return this;
    }
    

    static getExclusiveInstance(): InGameFeatureChoiceGroups | null {
        return InGameFeatureChoiceGroups.gameFeatureChoiceGroupsExclusive;
    }
    

    static getMultipleInstance(): InGameFeatureChoiceGroups | null {
        return InGameFeatureChoiceGroups.gameFeatureChoiceGroupsMultiple;
    }
    

    get(): ABHashtable | null {
        return this.hashtable;
    }
    

    add(name: string | null, list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        this.hashtable!.put(name, list); if (JThrowable.pending !== null) return;
    }
}

