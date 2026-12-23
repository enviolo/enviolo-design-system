/* Enviolo slider: keeps the filled part of <input type="range" class="slider"> in step with its value.
   After setting .value from script, dispatch an "input" event on the slider. */
(function(){
  function paint(el){
    var min=el.min===''?0:+el.min, max=el.max===''?100:+el.max;
    el.style.setProperty('--slider-value',(max>min?(el.value-min)/(max-min)*100:0)+'%');
  }
  function all(){Array.prototype.forEach.call(document.querySelectorAll('input[type="range"].slider'),paint);}
  document.addEventListener('input',function(e){if(e.target.matches&&e.target.matches('input[type="range"].slider'))paint(e.target);});
  document.addEventListener('reset',function(){setTimeout(all,0);});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();
})();
