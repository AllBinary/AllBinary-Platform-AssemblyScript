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
// import javax.microedition.lcdui.Command
// import javax.microedition.lcdui.CommandListener
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.LcduiItem
// import org.allbinary.J2MEUtil
// import org.allbinary.animation.Animation
// import org.allbinary.animation.IndexedAnimationBehavior
// import org.allbinary.animation.special.SpecialAnimation
// import org.allbinary.business.advertisement.GameAdStateFactory
// import org.allbinary.canvas.BaseGameStatistics
// import org.allbinary.canvas.CustomGameMenuUtil
// import org.allbinary.canvas.FullScreenUtil
// import org.allbinary.canvas.GameStatisticsFactory
// import org.allbinary.canvas.RunnableCanvas
// import org.allbinary.game.GameAdState
// import org.allbinary.game.commands.GameCommandsFactory
// import org.allbinary.game.configuration.event.ChangedGameFeatureListener
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.GameFeatureFactory
// import org.allbinary.game.configuration.feature.InputFeatureFactory
// import org.allbinary.game.configuration.feature.MainFeatureFactory
// import org.allbinary.game.init.BasicBuildGameInitializerFactory
// import org.allbinary.game.init.GameInitializationUtil
// import org.allbinary.game.input.GameInputStrings
// import org.allbinary.game.input.GameKey
// import org.allbinary.game.input.GameKeyFactory
// import org.allbinary.game.input.PlatformInputMappingFactory
// import org.allbinary.game.input.event.DownGameKeyEventHandler
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.game.input.event.GameKeyEventFactory
// import org.allbinary.game.input.event.GameKeyEventHandler
// import org.allbinary.game.input.event.UpGameKeyEventHandler
// import org.allbinary.game.input.mapping.InputToGameKeyMapping
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.SWTUtil
// import org.allbinary.game.midlet.DemoGameMidlet
// import org.allbinary.game.score.HighScoreCommands
// import org.allbinary.game.score.HighScores
// import org.allbinary.game.score.HighScoresFactoryInterface
// import org.allbinary.game.score.HighScoresHelper
// import org.allbinary.game.score.HighScoresPaintable
// import org.allbinary.game.score.NullHighScoresSingletonFactory
// import org.allbinary.game.state.GameState
// import org.allbinary.game.state.GameStateFactory
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.ResizableListenerHandler
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvas
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvasFactory
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.displayable.command.MyCommandsFactory
// import org.allbinary.graphics.displayable.event.DisplayChangeEvent
// import org.allbinary.graphics.displayable.event.DisplayChangeEventHandler
// import org.allbinary.graphics.displayable.event.DisplayChangeEventListener
// import org.allbinary.graphics.form.FormType
// import org.allbinary.graphics.form.FormTypeFactory
// import org.allbinary.graphics.form.ScrollSelectionForm
// import org.allbinary.graphics.opengles.CurrentDisplayableFactory
// import org.allbinary.graphics.opengles.OpenGLFeatureFactory
// import org.allbinary.graphics.opengles.OpenGLFeatureUtil
// import org.allbinary.graphics.opengles.OpenGLThreadUtil
// import org.allbinary.graphics.paint.InitUpdatePaintable
// import org.allbinary.graphics.paint.NullPaintable
// import org.allbinary.graphics.paint.Paintable
// import org.allbinary.graphics.paint.PaintableInterface
// import org.allbinary.graphics.paint.StatePaintable
// import org.allbinary.graphics.paint.StatePaintableFactory
// import org.allbinary.input.motion.gesture.observer.BasicMotionGesturesHandler
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.system.os.OperatingSystemFactory
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface
// import org.allbinary.logic.system.security.licensing.InApplicationPurchaseFactory
// import org.allbinary.logic.system.security.licensing.LockableFeature
// import org.allbinary.logic.system.security.licensing.LockableFeatureFactory
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.media.audio.AllBinaryMediaManager
// import org.allbinary.media.audio.EarlySoundsFactory
// import org.allbinary.string.CommonSeps
// import org.allbinary.time.TimeDelayHelper
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class StartCanvas extends RunnableCanvas implements GameCanvasRunnableInterface, MenuListener, DisplayChangeEventListener, PaintableInterface, ItemStateListener, GameStateCompositeInterface {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.StartCanvas";
    }
    static readonly id: i32 = 0;
    @lazy static readonly BOT_GAME_STATS: string | null = "Bot Game Statistics: ";
    basicColorFactory: BasicColorFactory | null = null;
    features: Features | null = null;
    openGLFeatureFactory: OpenGLFeatureFactory | null = null;
    myCommandsFactory: MyCommandsFactory | null = null;
    gameAdStateFactory: GameAdStateFactory | null = null;
    gameStateFactory: GameStateFactory | null = null;
    gameInputStrings: GameInputStrings | null = null;
    formUtil: FormUtil | null = null;
    basicGameDemoPaintable: StatePaintable | null = null;
    specialAnimationInterface: SpecialAnimation | null = null;
    paintedSpecialAnimationInterface: Animation | null = null;
    fullScreenUtil: FullScreenUtil | null = null;
    highScoresHelper: HighScoresHelper | null = null;
    realHighScoresPaintable: HighScoresPaintable | null = null;
    highScoresPaintable: Paintable | null = null;
    state: i32 = 0;
    timeDelayHelper: TimeDelayHelper | null = null;
    highScoresFactoryInterface: HighScoresFactoryInterface | null = null;
    menuInputProcessor: BasicMenuInputProcessor | null = null;
    menuForm: ScrollSelectionForm | null = null;
    gameInitializationInterfaceFactoryInterface: BasicBuildGameInitializerFactory | null = null;
    initialized: bool = false;
    defaultPaintableInterface: Paintable | null = null;
    paintableInterface: PaintableInterface | null = null;
    overlayPaintable: InitUpdatePaintable | null = null;
    tempWait: i32 = 0;
    inputToGameKeyMapping: InputToGameKeyMapping | null = null;
    gameRunnable: GameRunnable | null = null;
    progressPaintable: PaintableInterface | null = null;
    isSingleKeyRepeatableProcessing: bool = false;
    NONE: GameKey | null = null;
    gameKeyEventFactory: GameKeyEventFactory | null = null;
    SET_STATE: string | null = null;
    baseGameStatistics: BaseGameStatistics | null = null;

    jfields_StartCanvas(): void {
    this.basicColorFactory = BasicColorFactory.getInstance();
    this.features = Features.getInstance();
    this.openGLFeatureFactory = OpenGLFeatureFactory.getInstance();
    this.myCommandsFactory = MyCommandsFactory.getInstance();
    this.gameAdStateFactory = GameAdStateFactory.getInstance();
    this.gameStateFactory = GameStateFactory.getInstance();
    this.gameInputStrings = GameInputStrings.getInstance();
    this.formUtil = FormUtil.getInstance();
    this.basicGameDemoPaintable = StatePaintableFactory.getInstance();
    this.specialAnimationInterface = SpecialAnimation.getInstance();
    this.paintedSpecialAnimationInterface = SpecialAnimation.getInstance();
    this.fullScreenUtil = FullScreenUtil.getInstance();
    this.highScoresHelper = new HighScoresHelper().jinit_HighScoresHelper_0();
    this.realHighScoresPaintable = new HighScoresPaintable().jinit_HighScoresPaintable_0();
    this.highScoresPaintable = NullPaintable.getInstance();
    this.state = 0;
    this.timeDelayHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(6000);
    
    this.menuInputProcessor = NoMenuInputProcessor.getInstance();
    this.menuForm = ScrollSelectionForm.getNullScrollSelectionForm();
    
    this.initialized = false;
    this.defaultPaintableInterface = NullPaintable.getInstance();
    this.paintableInterface = NullPaintable.getInstance();
    
    this.tempWait = jnp<GameRunnable | null>(NullWaitGameRunnable.getInstance()).WAIT;
    this.inputToGameKeyMapping = jnp<PersistentInputMapping | null>(jnp<PlatformInputMappingFactory | null>(PlatformInputMappingFactory.getInstance()).getPersistentInputMappingInstance()).getInputMapping();
    this.gameRunnable = NullWaitGameRunnable.getInstance();
    this.progressPaintable = ProgressCanvasFactory.getLazyInstance();
    this.isSingleKeyRepeatableProcessing = this.features!.isFeature(jnp<InputFeatureFactory | null>(InputFeatureFactory.getInstance()).SINGLE_KEY_REPEAT_PRESS);
    this.NONE = jnp<GameKeyFactory | null>(GameKeyFactory.getInstance()).NONE;
    this.gameKeyEventFactory = GameKeyEventFactory.getInstance();
    this.SET_STATE = "setState";
    this.baseGameStatistics = GameStatisticsFactory.getInstance();
    }
    

    jinit_StartCanvas_7(abeClientInformation: AbeClientInformationInterface | null, commandListener: CommandListener | null, highScoresFactoryInterface: HighScoresFactoryInterface | null, paintable: Paintable | null, overlayPaintable: InitUpdatePaintable | null, gameInitializationInterfaceFactoryInterface: BasicBuildGameInitializerFactory | null, isContinue: bool): StartCanvas {
        if (JThrowable.pending !== null) return this;
        super.jinit_RunnableCanvas_3(commandListener, jnp<CurrentDisplayableFactory | null>(CurrentDisplayableFactory.getInstance()).DEFAULT_CHILD_NAME_LIST, true);
        this.jfields_StartCanvas(); if (JThrowable.pending !== null) return this;
        this.setWait(jnp<GameRunnable | null>(NullWaitGameRunnable.getInstance()).WAIT); if (JThrowable.pending !== null) return this;
        this.gameInitializationInterfaceFactoryInterface = gameInitializationInterfaceFactoryInterface;
        jnp<GameInitializationUtil | null>(GameInitializationUtil.getInstance()).initDemo(abeClientInformation, this, gameInitializationInterfaceFactoryInterface); if (JThrowable.pending !== null) return this;
        jnp<ResizableListenerHandler | null>(ResizableListenerHandler.getInstance()).fireEvent(false); if (JThrowable.pending !== null) return this;
        this.overlayPaintable = overlayPaintable;
        this.highScoresFactoryInterface = highScoresFactoryInterface;
        this.setDefaultPaintableInterface(paintable); if (JThrowable.pending !== null) return this;
        this.setPaintableInterface(this.getDefaultPaintableInterface()); if (JThrowable.pending !== null) return this;
        if (isContinue) {
            this.addCommand(jnp<GameCommandsFactory | null>(GameCommandsFactory.getInstance()).CONTINUE_COMMAND); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        if (jnp<ChangedGameFeatureListener | null>(ChangedGameFeatureListener.getInstance()).isChangedFeature(jnp<GameFeatureFactory | null>(GameFeatureFactory.getInstance()).SOUND)) { if (JThrowable.pending !== null) return this;
            this.mediaInit(); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        jnp<DisplayChangeEventHandler | null>(DisplayChangeEventHandler.getInstance()).addListenerInterface(this); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    onDisplayChangeEvent(displayChangeEvent: DisplayChangeEvent | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let scrollSelectionForm: ScrollSelectionForm | null = this.getMenuForm(); if (JThrowable.pending !== null) break;
            if (scrollSelectionForm != null) {
                let formType: FormType | null = jnn(FormTypeFactory.getInstance()).getFormType(); if (JThrowable.pending !== null) break;
                let rectangle: Rectangle | null = jnn(this.formUtil).createFormRectangle(); if (JThrowable.pending !== null) break;
                jnn(scrollSelectionForm).init(rectangle, formType); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            jnn(this.overlayPaintable).init(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.canvasStrings!.ON_DISPLAY_CHANGE_EVENT, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getCustomCommands(): StaticArray<Object | null> | null {
        if (JThrowable.pending !== null) return null;
        let gameCommandsFactory: GameCommandsFactory | null = GameCommandsFactory.getInstance(); if (JThrowable.pending !== null) return null;
        if (J2MEUtil.isHTML()) { if (JThrowable.pending !== null) return null;
            let commandArray: StaticArray<Object | null> | null = StaticArray.fromArray<Object | null>([gameCommandsFactory!.START_COMMAND, jnp<HighScoreCommands | null>(HighScoreCommands.getInstance()).DISPLAY, GameInputMappingCanvas.DISPLAY, gameCommandsFactory!.DISPLAY_ABOUT]); if (JThrowable.pending !== null) return null;
            return commandArray;
        } else { if (JThrowable.pending !== null) return null;
            let commandList: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
            commandList!.add(gameCommandsFactory!.START_COMMAND); if (JThrowable.pending !== null) return null;
            let inApplicationPurchaseFactory: InApplicationPurchaseFactory | null = InApplicationPurchaseFactory.getInstance(); if (JThrowable.pending !== null) return null;
            if (inApplicationPurchaseFactory!.isEnabled()) { if (JThrowable.pending !== null) return null;
                let list: BasicArrayList | null = jnp<LockableFeatureFactory | null>(LockableFeatureFactory.getInstance()).getList(); if (JThrowable.pending !== null) return null;
                if (list!.size() > 0 && !inApplicationPurchaseFactory!.isPurchased(changetype<LockableFeature | null>(list!.get(0)))) { if (JThrowable.pending !== null) return null;
                    commandList!.add(gameCommandsFactory!.BUY_COMMAND); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
            commandList!.add(jnp<HighScoreCommands | null>(HighScoreCommands.getInstance()).DISPLAY); if (JThrowable.pending !== null) return null;
            do {
                let isOverScan: bool = jnn(jnn(OperatingSystemFactory.getInstance()).getOperatingSystemInstance()).isOverScan(); if (JThrowable.pending !== null) break;
                if (SWTUtil.isSWT) { if (JThrowable.pending !== null) break;
                    jnn(commandList).add(GameInputMappingCanvas.DISPLAY); if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break; if (!isOverScan) {
                    jnn(commandList).add(jnn(gameCommandsFactory).DISPLAY_OPTIONS); if (JThrowable.pending !== null) break;
                    jnn(commandList).add(jnn(gameCommandsFactory).DISPLAY_LOAD_FORM); if (JThrowable.pending !== null) break;
                    jnn(commandList).add(GameInputMappingCanvas.DISPLAY); if (JThrowable.pending !== null) break;
                } } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
            } if (JThrowable.pending !== null) return null;
            commandList!.add(gameCommandsFactory!.DISPLAY_ABOUT); if (JThrowable.pending !== null) return null;
            let commandArray: StaticArray<Object | null> | null = commandList!.toArray(); if (JThrowable.pending !== null) return null;
            return commandArray;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    initCommands(cmdListener: CommandListener | null): void {
        if (JThrowable.pending !== null) return;
        this.removeAllCommands(); if (JThrowable.pending !== null) return;
        let commandArray: StaticArray<Object | null> | null = this.getCustomCommands(); if (JThrowable.pending !== null) return;
        let size: i32 = commandArray!.length;
        for (let index: i32 = 0; index < size; index++) {
            this.addCommand(changetype<Command | null>(JArrays.get(commandArray, index))); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        CustomGameMenuUtil.add(this); if (JThrowable.pending !== null) return;
        this.setCommandListener(cmdListener); if (JThrowable.pending !== null) return;
    }
    

    initPostPaint(): void {
    }
    

    mediaInit(): void {
        if (JThrowable.pending !== null) return;
        AllBinaryMediaManager.init(EarlySoundsFactory.getInstance()); if (JThrowable.pending !== null) return;
    }
    

    itemStateChanged(item: LcduiItem | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(this.commonStrings!.NOT_IMPLEMENTED, this); if (JThrowable.pending !== null) return;
    }
    

    initMenu(): void {
        if (JThrowable.pending !== null) return;
        this.close(); if (JThrowable.pending !== null) return;
        this.open(); if (JThrowable.pending !== null) return;
    }
    

    open(): void {
        if (JThrowable.pending !== null) return;
        jnp<BasicMotionGesturesHandler | null>(BasicMotionGesturesHandler.getInstance()).addListenerInterface(this.getMenuInputProcessor()); if (JThrowable.pending !== null) return;
        jnp<GameKeyEventHandler | null>(GameKeyEventHandler.getInstance()).addListener(this.getMenuInputProcessor()); if (JThrowable.pending !== null) return;
    }
    

    close(): void {
        if (JThrowable.pending !== null) return;
        jnp<BasicMotionGesturesHandler | null>(BasicMotionGesturesHandler.getInstance()).removeListener(this.getMenuInputProcessor()); if (JThrowable.pending !== null) return;
        jnp<GameKeyEventHandler | null>(GameKeyEventHandler.getInstance()).removeListener(this.getMenuInputProcessor()); if (JThrowable.pending !== null) return;
    }
    

    getSourceId(): i32 {
        return StartCanvas.id;
    }
    

    keyPressed(keyCode: i32): void {
        if (JThrowable.pending !== null) return;
        this.keyPressedByDevice(keyCode, 0); if (JThrowable.pending !== null) return;
    }
    

    keyReleased(keyCode: i32): void {
        if (JThrowable.pending !== null) return;
        this.keyReleasedByDevice(keyCode, 0); if (JThrowable.pending !== null) return;
    }
    

    keyRepeated(keyCode: i32): void {
        if (JThrowable.pending !== null) return;
        this.keyRepeatedByDevice(keyCode, 0); if (JThrowable.pending !== null) return;
    }
    

    keyPressedByDevice(keyCode: i32, deviceId: i32): void {
        if (JThrowable.pending !== null) return;
        this.addGameKeyEvent(keyCode, false); if (JThrowable.pending !== null) return;
    }
    

    keyReleasedByDevice(keyCode: i32, deviceId: i32): void {
        if (JThrowable.pending !== null) return;
        this.removeGameKeyEvent(keyCode, false); if (JThrowable.pending !== null) return;
    }
    

    keyRepeatedByDevice(keyCode: i32, deviceId: i32): void {
        if (JThrowable.pending !== null) return;
        if (this.isSingleKeyRepeatableProcessing) {
            this.addGameKeyEvent(keyCode, true); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    addGameKeyEvent(keyCode: i32, repeated: bool): void {
        if (JThrowable.pending !== null) return;
        do {
            let gameKey: GameKey | null = jnn(this.inputToGameKeyMapping).getInstanceForCanvas(this, keyCode); if (JThrowable.pending !== null) break;
            if (gameKey != this.NONE) {
                let gameKeyEvent: GameKeyEvent | null = jnn(this.gameKeyEventFactory).getInstanceForInput(this, gameKey); if (JThrowable.pending !== null) break;
                jnn(DownGameKeyEventHandler.getInstance()).fireEvent(gameKeyEvent); if (JThrowable.pending !== null) break;
            } else {
                { const jarg1 = JObject.jtoString(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append(jnn(this.gameInputStrings).NO_KEY)).appendint(keyCode)); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, jnn(this.gameInputStrings).ADD_KEY_EVENT); } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put("Key Event Error", this, this.gameInputStrings!.ADD_KEY_EVENT, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeGameKeyEvent(keyCode: i32, repeated: bool): void {
        if (JThrowable.pending !== null) return;
        do {
            let gameKey: GameKey | null = jnn(this.inputToGameKeyMapping).getInstanceForCanvas(this, keyCode); if (JThrowable.pending !== null) break;
            if (gameKey != this.NONE) {
                let gameKeyEvent: GameKeyEvent | null = jnn(this.gameKeyEventFactory).getInstanceForInput(this, gameKey); if (JThrowable.pending !== null) break;
                jnn(UpGameKeyEventHandler.getInstance()).fireEvent(gameKeyEvent); if (JThrowable.pending !== null) break;
            } else {
                { const jarg1 = JObject.jtoString(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append(jnn(this.gameInputStrings).NO_KEY)).appendint(keyCode)); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, jnn(this.gameInputStrings).REMOVE_KEY_EVENT); } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put("Key Event Error", this, this.gameInputStrings!.REMOVE_KEY_EVENT, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    pause(): void {
        if (JThrowable.pending !== null) return;
        this.close(); if (JThrowable.pending !== null) return;
        this.setPaused(true); if (JThrowable.pending !== null) return;
    }
    

    unPause(): void {
        if (JThrowable.pending !== null) return;
        this.open(); if (JThrowable.pending !== null) return;
        this.setPaused(false); if (JThrowable.pending !== null) return;
    }
    

    isPausable(): bool {
        if (JThrowable.pending !== null) return false;
        if (jnp<CurrentDisplayableFactory | null>(CurrentDisplayableFactory.getInstance()).getUsedRunnable() == NullWaitGameRunnable.getInstance()) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isGameOver(): bool {
        if (JThrowable.pending !== null) return false;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.commonStrings!.NOT_IMPLEMENTED)).append(" since not a game")), this, "isGameOver"); if (JThrowable.pending !== null) return false;
        return false;
    }
    

    setLoadStateHashtable(hashtable: ABHashtable | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF("Trying to continue a demo lol - only continue a game canvas not the demo", this, "setLoadStateHashtable"); if (JThrowable.pending !== null) return;
    }
    

    getLoadStateHashtable(): ABHashtable | null {
        if (JThrowable.pending !== null) return null;
        this.logUtil!.putF("Trying to continue a demo lol - only continue a game canvas not the demo", this, "getLoadStateHashtable"); if (JThrowable.pending !== null) return null;
        return this.stdUtil!.NULL_TABLE;
    }
    

    getCurrentStateHashtable(): ABHashtable | null {
        if (JThrowable.pending !== null) return null;
        this.logUtil!.putF("Trying to save the AI lol", this, "getCurrentStateHashtable"); if (JThrowable.pending !== null) return null;
        return this.stdUtil!.NULL_TABLE;
    }
    

    setHighScoreSubmitted(isNotUsed: bool): void {
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.paintableInterface!.paint(graphics); if (JThrowable.pending !== null) return;
        this.paintedSpecialAnimationInterface!.paintXY(graphics, 0, 0); if (JThrowable.pending !== null) return;
        this.highScoresPaintable!.paint(graphics); if (JThrowable.pending !== null) return;
        jnp(this.getBasicGameDemoPaintable()).paint(graphics); if (JThrowable.pending !== null) return;
        this.overlayPaintable!.paint(graphics); if (JThrowable.pending !== null) return;
        this.progressPaintable!.paint(graphics); if (JThrowable.pending !== null) return;
    }
    

    paintThreed(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.paintableInterface!.paintThreed(graphics); if (JThrowable.pending !== null) return;
        this.paintedSpecialAnimationInterface!.paintThreedXYZ(graphics, 0, 0, 0); if (JThrowable.pending !== null) return;
    }
    

    processGameOver(): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF("Not Implemented since not a game", this, "setGameOver"); if (JThrowable.pending !== null) return;
    }
    

    demoStateChange(): void {
        if (JThrowable.pending !== null) return;
        let newState: i32 = this.state + 1;
        if (newState > 2) {
            newState = 0;
        } else if (newState == 2) {
            if (!this.highScoresHelper!.isAnyHighScores()) { if (JThrowable.pending !== null) return;
                newState = 0;
            } else { if (JThrowable.pending !== null) return;
                let highScores: HighScores | null = this.highScoresHelper!.getNextHighScores(); if (JThrowable.pending !== null) return;
                if (highScores == NullHighScoresSingletonFactory.getInstance()) { if (JThrowable.pending !== null) return;
                    newState = 0;
                } else { if (JThrowable.pending !== null) return;
                    jnp(this.getRealHighScoresPaintable()).setHighScores(highScores); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.setState(newState); if (JThrowable.pending !== null) return;
        this.updateDemoState(); if (JThrowable.pending !== null) return;
    }
    

    updateDemoState(): void {
        if (JThrowable.pending !== null) return;
        PreLogUtil.put(JObject.jtoString(jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).createInstance(this.state)), this, this.SET_STATE); if (JThrowable.pending !== null) return;
        jnp(this.getBasicGameDemoPaintable()).setState(this.state); if (JThrowable.pending !== null) return;
        if (this.state == 0) {
            { const jt = NullPaintable.getInstance(); if (JThrowable.pending !== null) return; this.highScoresPaintable = jt; }; if (JThrowable.pending !== null) return;
            { const jt = this.getSpecialAnimationInterface(); if (JThrowable.pending !== null) return; this.paintedSpecialAnimationInterface = jt; }; if (JThrowable.pending !== null) return;
            jnp(this.getSpecialAnimationInterface()).reset(); if (JThrowable.pending !== null) return;
        } else if (this.state == 1) {
            { const jt = SpecialAnimation.getInstance(); if (JThrowable.pending !== null) return; this.paintedSpecialAnimationInterface = jt; }; if (JThrowable.pending !== null) return;
        } else if (this.state == 2) {
            { const jt = this.getRealHighScoresPaintable(); if (JThrowable.pending !== null) return; this.highScoresPaintable = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let gameAdState: GameAdState | null = this.gameAdStateFactory!.getCurrentInstance(); if (JThrowable.pending !== null) return;
        gameAdState!.processPageAdState(); if (JThrowable.pending !== null) return;
    }
    

    getNextRandom(): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JException().jinit_JException_1(this.commonStrings!.NOT_IMPLEMENTED)); return 0; }
        return 0;
    }
    

    createGameLayerManager(randomValue: i32): AllBinaryGameLayerManager | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JException().jinit_JException_1(this.commonStrings!.NOT_IMPLEMENTED)); return null; }
        return null;
    }
    

    createRunnable(randomLevel: i32): GameCanvasRunnableInterface | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JException().jinit_JException_1(this.commonStrings!.NOT_IMPLEMENTED)); return null; }
        return null;
    }
    

    createCanvas(): void {
        if (JThrowable.pending !== null) return;
        { const jt = NullPaintable.getInstance(); if (JThrowable.pending !== null) return; this.highScoresPaintable = jt; }; if (JThrowable.pending !== null) return;
        let randomLevel: i32 = this.getNextRandom(); if (JThrowable.pending !== null) return;
    }
    

    start(): void {
    }
    

    preDemoProcess(): void {
        if (JThrowable.pending !== null) return;
        this.overlayPaintable!.update(); if (JThrowable.pending !== null) return;
    }
    

    process(): void {
        if (JThrowable.pending !== null) return;
        jnp(this.getMenuInputProcessor()).processInputList(); if (JThrowable.pending !== null) return;
        this.preDemoProcess(); if (JThrowable.pending !== null) return;
        if (this.state == 0) {
            let indexedAnimationBehavior: IndexedAnimationBehavior | null = changetype<IndexedAnimationBehavior | null>(jnp(this.getSpecialAnimationInterface()).getAnimationBehavior()); if (JThrowable.pending !== null) return;
            if (indexedAnimationBehavior!.loopIndex < 1) {
                this.timeDelayHelper!.setStartTimeTNT(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            let demoGameMidlet: DemoGameMidlet | null = changetype<DemoGameMidlet | null>(this.getCustomCommandListener()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    startDemoGame(): void {
    }
    

    processGame(): void {
        if (JThrowable.pending !== null) return;
        this.gameRunnable!.run(); if (JThrowable.pending !== null) return;
        this.specialAnimationInterface!.nextFrame(); if (JThrowable.pending !== null) return;
        this.process(); if (JThrowable.pending !== null) return;
    }
    

    run(): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.START_RUNNABLE, this, this.commonStrings!.RUN); if (JThrowable.pending !== null) return;
        do {
            let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) break;
            jnn(progressCanvas).addNormalPortion(50, "Demo Thread"); if (JThrowable.pending !== null) break;
            this.setCurrentThread(); if (JThrowable.pending !== null) break;
            this.setRunning(true); if (JThrowable.pending !== null) break;
            if (jnn(this.features).isFeature(jnn(MainFeatureFactory.getInstance()).LOAD_ONDEMAND)) { if (JThrowable.pending !== null) break;
                jnn(progressCanvas).end(); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                jnn(progressCanvas).addNormalPortion(50, "Demo Thread Running"); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            { const jarg1 = this; const jarg2 = this.getCustomCommandListener(); if (JThrowable.pending !== null) break; jnn(this.fullScreenUtil).initOnRun(jarg1, jarg2); } if (JThrowable.pending !== null) break;
            this.initMenu(); if (JThrowable.pending !== null) break;
            this.initPostPaint(); if (JThrowable.pending !== null) break;
            this.updateDemoState(); if (JThrowable.pending !== null) break;
            if (jnn(this.features).isDefault(jnn(this.openGLFeatureFactory).OPENGL_AS_GAME_THREAD)) { if (JThrowable.pending !== null) break;
                jnn(OpenGLThreadUtil.getInstance()).onResume(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (jnn(this.features).isDefault(jnn(this.openGLFeatureFactory).OPENGL_AS_GAME_THREAD) || J2MEUtil.isHTML()) { if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                while ((this.isRunning()) && JThrowable.pending === null) {
                    jnn(this.loopTimeHelper).setStartTimeTNT(); if (JThrowable.pending !== null) break;
                    this.processGame(); if (JThrowable.pending !== null) break;
                    this.processLoopSleep(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                this.end(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.RUN, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.END_RUNNABLE, this, this.commonStrings!.RUN); if (JThrowable.pending !== null) return;
    }
    

    setRunning(running: bool): void {
        if (JThrowable.pending !== null) return;
        super.setRunning(running); if (JThrowable.pending !== null) return;
        do {
            if ((jnn(this.features).isDefault(jnn(this.openGLFeatureFactory).OPENGL) || J2MEUtil.isHTML()) && !running) { if (JThrowable.pending !== null) break;
                let currentDisplayableFactory: CurrentDisplayableFactory | null = CurrentDisplayableFactory.getInstance(); if (JThrowable.pending !== null) break;
                jnn(currentDisplayableFactory).clearRunnable(); if (JThrowable.pending !== null) break;
                this.end(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.SET_RUNNING, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    end(): void {
        if (JThrowable.pending !== null) return;
        let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return;
        this.baseGameStatistics!.add(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(StartCanvas.BOT_GAME_STATS)).append(JObject.jtoString(this.baseGameStatistics))).append(jnp<CommonSeps | null>(CommonSeps.getInstance()).NEW_LINE))); if (JThrowable.pending !== null) return;
        this.baseGameStatistics!.init(); if (JThrowable.pending !== null) return;
        if (this.features!.isFeature(jnp<MainFeatureFactory | null>(MainFeatureFactory.getInstance()).LOAD_ONDEMAND)) { if (JThrowable.pending !== null) return;
            progressCanvas!.start(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.logUtil!.putF("Demo End", this, this.commonStrings!.RUN); if (JThrowable.pending !== null) return;
        this.close(); if (JThrowable.pending !== null) return;
        jnp<DisplayChangeEventHandler | null>(DisplayChangeEventHandler.getInstance()).removeListener(this); if (JThrowable.pending !== null) return;
    }
    

    setGameState(gameState: GameState | null): void {
    }
    

    getGameState(): GameState | null {
        return this.gameStateFactory!.PLAYING_GAME_STATE;
    }
    

    getState(): i32 {
        return this.state;
    }
    

    setState(state: i32): void {
        if (JThrowable.pending !== null) return;
        this.state = state;
    }
    

    isHighScoreSubmitted(): bool {
        if (JThrowable.pending !== null) return false;
        this.logUtil!.putF("Wow the AI got a high score!", this, "isHighScoreSubmitted"); if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getRealHighScoresPaintable(): HighScoresPaintable | null {
        return this.realHighScoresPaintable;
    }
    

    setSpecialAnimationInterface(specialAnimationInterface: SpecialAnimation | null): void {
        if (JThrowable.pending !== null) return;
        specialAnimationInterface!.setFrame(0); if (JThrowable.pending !== null) return;
        this.specialAnimationInterface = specialAnimationInterface;
    }
    

    getSpecialAnimationInterface(): SpecialAnimation | null {
        return this.specialAnimationInterface;
    }
    

    setPaintableInterface(paintableInterface: PaintableInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.paintableInterface = paintableInterface;
    }
    

    getPaintableInterface(): PaintableInterface | null {
        return this.paintableInterface;
    }
    

    setDefaultPaintableInterface(defaultPaintableInterface: Paintable | null): void {
        if (JThrowable.pending !== null) return;
        this.defaultPaintableInterface = defaultPaintableInterface;
    }
    

    getDefaultPaintableInterface(): Paintable | null {
        return this.defaultPaintableInterface;
    }
    

    getHighScoresFactoryInterface(): HighScoresFactoryInterface | null {
        return this.highScoresFactoryInterface;
    }
    

    setMenuInputProcessor(menuInputProcessor: BasicMenuInputProcessor | null): void {
        if (JThrowable.pending !== null) return;
        this.menuInputProcessor = menuInputProcessor;
    }
    

    getMenuInputProcessor(): BasicMenuInputProcessor | null {
        return this.menuInputProcessor;
    }
    

    getMenuForm(): ScrollSelectionForm | null {
        return this.menuForm;
    }
    

    setMenuForm(menuForm: ScrollSelectionForm | null): void {
        if (JThrowable.pending !== null) return;
        this.menuForm = menuForm;
    }
    

    isInitialized(): bool {
        return this.initialized;
    }
    

    getOverlayPaintable(): Paintable | null {
        return this.overlayPaintable;
    }
    

    setBasicGameDemoPaintable(basicGameDemoPaintable: StatePaintable | null): void {
        if (JThrowable.pending !== null) return;
        this.basicGameDemoPaintable = basicGameDemoPaintable;
    }
    

    getBasicGameDemoPaintable(): StatePaintable | null {
        return this.basicGameDemoPaintable;
    }
    

    setTempWait(tempWait: i32): void {
        if (JThrowable.pending !== null) return;
        this.tempWait = tempWait;
    }
    

    getTempWait(): i32 {
        return this.tempWait;
    }
    

    isSingleThread(): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<OpenGLFeatureUtil | null>(OpenGLFeatureUtil.getInstance()).isAnyThreed() || SWTUtil.isSWT;
    }
    

    isRunningInAnotherThread(): bool {
        if (JThrowable.pending !== null) return false;
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return false;
        let openGLFeatureFactory: OpenGLFeatureFactory | null = OpenGLFeatureFactory.getInstance(); if (JThrowable.pending !== null) return false;
        if (features!.isDefault(openGLFeatureFactory!.OPENGL_AS_GAME_THREAD)) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return this.isRunning();
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getGameInitializationInterfaceFactoryInterface(): BasicBuildGameInitializerFactory | null {
        return this.gameInitializationInterfaceFactoryInterface;
    }
    

    getTitle(): string | null {
        if (JThrowable.pending !== null) return null;
        return super.getTitle();
    }
    

    isPaused(): bool {
        if (JThrowable.pending !== null) return false;
        return super.isPaused();
    }
    

    getType(): i32 {
        if (JThrowable.pending !== null) return 0;
        return super.getType();
    }
}

