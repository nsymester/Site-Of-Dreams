(function(){function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s}return e})()({1:[function(require,module,exports){
'use strict';

/* jshint esversion:6 */

var contact = function () {

    // cache DOM
    var $msgSubmit = $('.msgSubmit');
    var $formSubmit = $('.form__submit');

    // will run if create product form was submitted
    $(document).on('submit', '#contactForm', function (evt) {

        // get form data
        var formData = JSON.stringify($(this).serializeObject());

        if (formData != null) {
            // submit form data to api
            $.ajax({
                url: "/api/objects/create",
                type: "POST",
                contentType: 'application/json',
                data: formData,
                success: function success(result) {
                    // product was created, go back to products list
                    // console.log("Got it.");
                    $msgSubmit.text("Message Sent!");
                    $msgSubmit.addClass('h3');
                    $msgSubmit.removeClass('hidden');

                    $formSubmit.addClass('disabled');
                    $formSubmit.attr('disabled', 'disabled');
                },
                error: function error(xhr, resp, text) {
                    // show error to console
                    console.error(xhr, resp, text);
                }
            });
        } else {
            console.error('form data is empty');
        }

        return false;
    });
}();

module.exports = contact;

},{}],2:[function(require,module,exports){
'use strict';

/* jshint esversion:6 */

var project = function () {

    // cacheDOM
    var $projectLink = $(".project__link");
    var $backButton = $('#back-button');
    var $backBtn = $('.back-btn');
    // bind events
    $projectLink.click(showProject);
    $backButton.click(returnToGallery);

    // event methods
    function showProject(event) {
        event.preventDefault();

        // cacheDOM
        var $href = $(this).attr('href') + ' ' + $(this).attr('data-action'),
            $dataShow = $('#project-gallery-view'),
            $dataHide = $('#project-item'),
            $preLoader = $('#loader');
        //$backBtn       = $('.back-btn');

        $dataHide.animate({ 'marginLeft': '-120%' }, { duration: 400, queue: false });

        $dataHide.fadeOut(400);

        setTimeout(function () {
            $preLoader.show();
        }, 400);
        setTimeout(function () {
            $dataShow.load($href, function () {
                $preLoader.hide();
                $dataShow.fadeIn(600);
                $backBtn.show().fadeIn(600);
            });
        }, 800);
    }

    function returnToGallery(event) {
        event.preventDefault();

        // cacheDOM
        var $dataShow = $('#project-item'),
            $dataHide = $('#project-gallery-view'),
            $dataAnimate = $("[data-animate]");

        $dataAnimate.each(function () {
            $(this).addClass($(this).attr('data-animate'));
        });

        $dataHide.fadeOut(400);
        //$(this).fadeOut(400);
        setTimeout(function () {
            $dataShow.animate({ 'marginLeft': '0' }, { duration: 400, queue: false });
            $dataShow.fadeIn(400);
            $backBtn.hide();
        }, 400);
        setTimeout(function () {
            $dataShow.find('.fadeInRight, .fadeInLeft, .fadeInUp, .fadeInDown').removeClass('fadeInRight').removeClass('fadeInLeft').removeClass('fadeInUp').removeClass('fadeInDown');
        }, 1500);
    }

    return {};
}();

module.exports = project;

},{}],3:[function(require,module,exports){
"use strict";

/* jshint esversion:6 */

$(document).ready(function () {

    var project = require("./components/project.js");
    var contact = require("./components/contact.js");
});

M.AutoInit();

var sidenavElem = document.querySelector('.sidenav');
var sidenavInstance = M.Sidenav.init(sidenavElem, {});

var elem = document.querySelector('.scrollspy');
var instance = M.ScrollSpy.init(elem, {});

// function to make form values to json format
// $.fn = $.prototype
$.fn.serializeObject = function () {
    var o = {};
    var a = this.serializeArray();
    $.each(a, function () {
        if (o[this.name] !== undefined) {
            if (!o[this.name].push) {
                o[this.name] = [o[this.name]];
            }
            o[this.name].push(this.value || '');
        } else {
            o[this.name] = this.value || '';
        }
    });
    return o;
};

},{"./components/contact.js":1,"./components/project.js":2}]},{},[3])
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm5vZGVfbW9kdWxlcy9icm93c2VyLXBhY2svX3ByZWx1ZGUuanMiLCJzcmMvc2NyaXB0cy9jb21wb25lbnRzL2NvbnRhY3QuanMiLCJzcmMvc2NyaXB0cy9jb21wb25lbnRzL3Byb2plY3QuanMiLCJzcmMvc2NyaXB0cy9pbmRleC5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTs7O0FDQUE7O0FBRUEsSUFBSSxVQUFXLFlBQVc7O0FBRXRCO0FBQ0EsUUFBSSxhQUFhLEVBQUUsWUFBRixDQUFqQjtBQUNBLFFBQUksY0FBYyxFQUFFLGVBQUYsQ0FBbEI7O0FBRUE7QUFDQSxNQUFFLFFBQUYsRUFBWSxFQUFaLENBQWUsUUFBZixFQUF5QixjQUF6QixFQUF5QyxVQUFTLEdBQVQsRUFBYzs7QUFFbkQ7QUFDQSxZQUFJLFdBQVcsS0FBSyxTQUFMLENBQWUsRUFBRSxJQUFGLEVBQVEsZUFBUixFQUFmLENBQWY7O0FBRUEsWUFBSSxZQUFZLElBQWhCLEVBQXNCO0FBQ2xCO0FBQ0EsY0FBRSxJQUFGLENBQU87QUFDSCxxQkFBSyxxQkFERjtBQUVILHNCQUFNLE1BRkg7QUFHSCw2QkFBYSxrQkFIVjtBQUlILHNCQUFNLFFBSkg7QUFLSCx5QkFBUyxpQkFBUyxNQUFULEVBQWlCO0FBQ3RCO0FBQ0E7QUFDQSwrQkFBVyxJQUFYLENBQWdCLGVBQWhCO0FBQ0EsK0JBQVcsUUFBWCxDQUFvQixJQUFwQjtBQUNBLCtCQUFXLFdBQVgsQ0FBdUIsUUFBdkI7O0FBRUEsZ0NBQVksUUFBWixDQUFxQixVQUFyQjtBQUNBLGdDQUFZLElBQVosQ0FBaUIsVUFBakIsRUFBNkIsVUFBN0I7QUFDSCxpQkFkRTtBQWVILHVCQUFPLGVBQVMsR0FBVCxFQUFjLElBQWQsRUFBb0IsSUFBcEIsRUFBMEI7QUFDN0I7QUFDQSw0QkFBUSxLQUFSLENBQWMsR0FBZCxFQUFtQixJQUFuQixFQUF5QixJQUF6QjtBQUNIO0FBbEJFLGFBQVA7QUFvQkgsU0F0QkQsTUFzQk87QUFDSCxvQkFBUSxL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ZSxXQUFmLEVBQTRCLEVBQTVCLENBQXRCOztBQUVBLElBQUksT0FBTyxTQUFTLGFBQVQsQ0FBdUIsWUFBdkIsQ0FBWDtBQUNBLElBQUksV0FBVyxFQUFFLFNBQUYsQ0FBWSxJQUFaLENBQWlCLElBQWpCLEVBQXVCLEVBQXZCLENBQWY7O0FBRUE7QUFDQTtBQUNBLEVBQUUsRUFBRixDQUFLLGVBQUwsR0FBdUIsWUFDdkI7QUFDSSxRQUFJLElBQUksRUFBUjtBQUNBLFFBQUksSUFBSSxLQUFLLGNBQUwsRUFBUjtBQUNBLE1BQUUsSUFBRixDQUFPLENBQVAsRUFBVSxZQUFXO0FBQ2pCLFlBQUksRUFBRSxLQUFLLElBQVAsTUFBaUIsU0FBckIsRUFBZ0M7QUFDNUIsZ0JBQUksQ0FBQyxFQUFFLEtBQUssSUFBUCxFQUFhLElBQWxCLEVBQXdCO0FBQ3BCLGtCQUFFLEtBQUssSUFBUCxJQUFlLENBQUMsRUFBRSxLQUFLLElBQVAsQ0FBRCxDQUFmO0FBQ0g7QUFDRCxjQUFFLEtBQUssSUFBUCxFQUFhLElBQWIsQ0FBa0IsS0FBSyxLQUFMLElBQWMsRUFBaEM7QUFDSCxTQUxELE1BS087QUFDSCxjQUFFLEtBQUssSUFBUCxJQUFlLEtBQUssS0FBTCxJQUFjLEVBQTdCO0FBQ0g7QUFDSixLQVREO0FBVUEsV0FBTyxDQUFQO0FBQ0gsQ0FmRCIsImZpbGUiOiJnZW5lcmF0ZWQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlc0NvbnRlbnQiOlsiKGZ1bmN0aW9uKCl7ZnVuY3Rpb24gZSh0LG4scil7ZnVuY3Rpb24gcyhvLHUpe2lmKCFuW29dKXtpZighdFtvXSl7dmFyIGE9dHlwZW9mIHJlcXVpcmU9PVwiZnVuY3Rpb25cIiYmcmVxdWlyZTtpZighdSYmYSlyZXR1cm4gYShvLCEwKTtpZihpKXJldHVybiBpKG8sITApO3ZhciBmPW5ldyBFcnJvcihcIkNhbm5vdCBmaW5kIG1vZHVsZSAnXCIrbytcIidcIik7dGhyb3cgZi5jb2RlPVwiTU9EVUxFX05PVF9GT1VORFwiLGZ9dmFyIGw9bltvXT17ZXhwb3J0czp7fX07dFtvXVswXS5jYWxsKGwuZXhwb3J0cyxmdW5jdGlvbihlKXt2YXIgbj10W29dWzFdW2VdO3JldHVybiBzKG4/bjplKX0sbCxsLmV4cG9ydHMsZSx0LG4scil9cmV0dXJuIG5bb10uZXhwb3J0c312YXIgaT10eXBlb2YgcmVxdWlyZT09XCJmdW5jdGlvblwiJiZyZXF1aXJlO2Zvcih2YXIgbz0wO288ci5sZW5ndGg7bysrKXMocltvXSk7cmV0dXJuIHN9cmV0dXJuIGV9KSgpIiwiLyoganNoaW50IGVzdmVyc2lvbjo2ICovXG5cbnZhciBjb250YWN0ID0gKGZ1bmN0aW9uKCkge1xuXG4gICAgLy8gY2FjaGUgRE9NXG4gICAgdmFyICRtc2dTdWJtaXQgPSAkKCcubXNnU3VibWl0Jyk7XG4gICAgdmFyICRmb3JtU3VibWl0ID0gJCgnLmZvcm1fX3N1Ym1pdCcpO1xuXG4gICAgLy8gd2lsbCBydW4gaWYgY3JlYXRlIHByb2R1Y3QgZm9ybSB3YXMgc3VibWl0dGVkXG4gICAgJChkb2N1bWVudCkub24oJ3N1Ym1pdCcsICcjY29udGFjdEZvcm0nLCBmdW5jdGlvbihldnQpIHtcblxuICAgICAgICAvLyBnZXQgZm9ybSBkYXRhXG4gICAgICAgIHZhciBmb3JtRGF0YSA9IEpTT04uc3RyaW5naWZ5KCQodGhpcykuc2VyaWFsaXplT2JqZWN0KCkpO1xuXG4gICAgICAgIGlmIChmb3JtRGF0YSAhPSBudWxsKSB7XG4gICAgICAgICAgICAvLyBzdWJtaXQgZm9ybSBkYXRhIHRvIGFwaVxuICAgICAgICAgICAgJC5hamF4KHtcbiAgICAgICAgICAgICAgICB1cmw6IFwiL2FwaS9vYmplY3RzL2NyZWF0ZVwiLFxuICAgICAgICAgICAgICAgIHR5cGU6IFwiUE9TVFwiLFxuICAgICAgICAgICAgICAgIGNvbnRlbnRUeXBlOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgICAgICAgZGF0YTogZm9ybURhdGEsXG4gICAgICAgICAgICAgICAgc3VjY2VzczogZnVuY3Rpb24ocmVzdWx0KSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIHByb2R1Y3Qgd2FzIGNyZWF0ZWQsIGdvIGJhY2sgdG8gcHJvZHVjdHMgbGlzdFxuICAgICAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhcIkdvdCBpdC5cIik7XG4gICAgICAgICAgICAgICAgICAgICRtc2dTdWJtaXQudGV4dChcIk1lc3NhZ2UgU2VudCFcIik7XG4gICAgICAgICAgICAgICAgICAgICRtc2dTdWJtaXQuYWRkQ2xhc3MoJ2gzJyk7XG4gICAgICAgICAgICAgICAgICAgICRtc2dTdWJtaXQucmVtb3ZlQ2xhc3MoJ2hpZGRlbicpO1xuXG4gICAgICAgICAgICAgICAgICAgICRmb3JtU3VibWl0LmFkZENsYXNzKCdkaXNhYmxlZCcpO1xuICAgICAgICAgICAgICAgICAgICAkZm9ybVN1Ym1pdC5hdHRyKCdkaXNhYmxlZCcsICdkaXNhYmxlZCcpO1xuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgZXJyb3I6IGZ1bmN0aW9uKHhociwgcmVzcCwgdGV4dCkge1xuICAgICAgICAgICAgICAgICAgICAvLyBzaG93IGVycm9yIHRvIGNvbnNvbGVcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcih4aHIsIHJlc3AsIHRleHQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcignZm9ybSBkYXRhIGlzIGVtcHR5Jyk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfSk7XG59KSgpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGNvbnRhY3Q7XG4iLCIvKiBqc2hpbnQgZXN2ZXJzaW9uOjYgKi9cblxudmFyIHByb2plY3QgPSAoZnVuY3Rpb24oKSB7XG5cbiAgICAvLyBjYWNoZURPTVxuICAgIHZhciAkcHJvamVjdExpbmsgPSAkKFwiLnByb2plY3RfX2xpbmtcIik7XG4gICAgdmFyICRiYWNrQnV0dG9uID0gJCgnI2JhY2stYnV0dG9uJyk7XG4gICAgdmFyICRiYWNrQnRuID0gJCgnLmJhY2stYnRuJyk7XG4gICAgLy8gYmluZCBldmVudHNcbiAgICAkcHJvamVjdExpbmsuY2xpY2soc2hvd1Byb2plY3QpO1xuICAgICRiYWNrQnV0dG9uLmNsaWNrKHJldHVyblRvR2FsbGVyeSk7XG5cbiAgICAvLyBldmVudCBtZXRob2RzXG4gICAgZnVuY3Rpb24gc2hvd1Byb2plY3QoZXZlbnQpIHtcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAvLyBjYWNoZURPTVxuICAgICAgICB2YXIgJGhyZWYgPSAkKHRoaXMpLmF0dHIoJ2hyZWYnKSArICcgJyArICQodGhpcykuYXR0cignZGF0YS1hY3Rpb24nKSxcbiAgICAgICAgICAgICRkYXRhU2hvdyA9ICQoJyNwcm9qZWN0LWdhbGxlcnktdmlldycpLFxuICAgICAgICAgICAgJGRhdGFIaWRlID0gJCgnI3Byb2plY3QtaXRlbScpLFxuICAgICAgICAgICAgJHByZUxvYWRlciA9ICQoJyNsb2FkZXInKTtcbiAgICAgICAgLy8kYmFja0J0biAgICAgICA9ICQoJy5iYWNrLWJ0bicpO1xuXG4gICAgICAgICRkYXRhSGlkZS5hbmltYXRlKHsgJ21hcmdpbkxlZnQnOiAnLTEyMCUnIH0sIHsgZHVyYXRpb246IDQwMCwgcXVldWU6IGZhbHNlIH0pO1xuXG4gICAgICAgICRkYXRhSGlkZS5mYWRlT3V0KDQwMCk7XG5cbiAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpIHsgJHByZUxvYWRlci5zaG93KCk7IH0sIDQwMCk7XG4gICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAkZGF0YVNob3cubG9hZCgkaHJlZiwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgJHByZUxvYWRlci5oaWRlKCk7XG4gICAgICAgICAgICAgICAgJGRhdGFTaG93LmZhZGVJbig2MDApO1xuICAgICAgICAgICAgICAgICRiYWNrQnRuLnNob3coKS5mYWRlSW4oNjAwKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9LCA4MDApO1xuICAgIH1cblxuICAgIGZ1bmN0aW9uIHJldHVyblRvR2FsbGVyeShldmVudCkge1xuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgIC8vIGNhY2hlRE9NXG4gICAgICAgIHZhciAkZGF0YVNob3cgPSAkKCcjcHJvamVjdC1pdGVtJyksXG4gICAgICAgICAgICAkZGF0YUhpZGUgPSAkKCcjcHJvamVjdC1nYWxsZXJ5LXZpZXcnKSxcbiAgICAgICAgICAgICRkYXRhQW5pbWF0ZSA9ICQoXCJbZGF0YS1hbmltYXRlXVwiKTtcblxuICAgICAgICAkZGF0YUFuaW1hdGUuZWFjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICQodGhpcykuYWRkQ2xhc3MoJCh0aGlzKS5hdHRyKCdkYXRhLWFuaW1hdGUnKSk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgICRkYXRhSGlkZS5mYWRlT3V0KDQwMCk7XG4gICAgICAgIC8vJCh0aGlzKS5mYWRlT3V0KDQwMCk7XG4gICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAkZGF0YVNob3cuYW5pbWF0ZSh7ICdtYXJnaW5MZWZ0JzogJzAnIH0sIHsgZHVyYXRpb246IDQwMCwgcXVldWU6IGZhbHNlIH0pO1xuICAgICAgICAgICAgJGRhdGFTaG93LmZhZGVJbig0MDApO1xuICAgICAgICAgICAgJGJhY2tCdG4uaGlkZSgpO1xuXG5cbiAgICAgICAgfSwgNDAwKTtcbiAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICRkYXRhU2hvdy5maW5kKCcuZmFkZUluUmlnaHQsIC5mYWRlSW5MZWZ0LCAuZmFkZUluVXAsIC5mYWRlSW5Eb3duJykucmVtb3ZlQ2xhc3MoJ2ZhZGVJblJpZ2h0JykucmVtb3ZlQ2xhc3MoJ2ZhZGVJbkxlZnQnKS5yZW1vdmVDbGFzcygnZmFkZUluVXAnKS5yZW1vdmVDbGFzcygnZmFkZUluRG93bicpO1xuICAgICAgICB9LCAxNTAwKTtcbiAgICB9XG5cbiAgICByZXR1cm4ge307XG59KSgpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IHByb2plY3Q7IiwiLyoganNoaW50IGVzdmVyc2lvbjo2ICovXG5cbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uICgpIHtcblxuXHR2YXIgcHJvamVjdCA9IHJlcXVpcmUoXCIuL2NvbXBvbmVudHMvcHJvamVjdC5qc1wiKTtcblx0dmFyIGNvbnRhY3QgPSByZXF1aXJlKFwiLi9jb21wb25lbnRzL2NvbnRhY3QuanNcIik7XG5cbn0pO1xuXG5NLkF1dG9Jbml0KCk7XG5cbnZhciBzaWRlbmF2RWxlbSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5zaWRlbmF2Jyk7XG52YXIgc2lkZW5hdkluc3RhbmNlID0gTS5TaWRlbmF2LmluaXQoc2lkZW5hdkVsZW0sIHt9KTtcblxudmFyIGVsZW0gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc2Nyb2xsc3B5Jyk7XG52YXIgaW5zdGFuY2UgPSBNLlNjcm9sbFNweS5pbml0KGVsZW0sIHt9KTtcblxuLy8gZnVuY3Rpb24gdG8gbWFrZSBmb3JtIHZhbHVlcyB0byBqc29uIGZvcm1hdFxuLy8gJC5mbiA9ICQucHJvdG90eXBlXG4kLmZuLnNlcmlhbGl6ZU9iamVjdCA9IGZ1bmN0aW9uKClcbntcbiAgICB2YXIgbyA9IHt9O1xuICAgIHZhciBhID0gdGhpcy5zZXJpYWxpemVBcnJheSgpO1xuICAgICQuZWFjaChhLCBmdW5jdGlvbigpIHtcbiAgICAgICAgaWYgKG9bdGhpcy5uYW1lXSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBpZiAoIW9bdGhpcy5uYW1lXS5wdXNoKSB7XG4gICAgICAgICAgICAgICAgb1t0aGlzLm5hbWVdID0gW29bdGhpcy5uYW1lXV07XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBvW3RoaXMubmFtZV0ucHVzaCh0aGlzLnZhbHVlIHx8ICcnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG9bdGhpcy5uYW1lXSA9IHRoaXMudmFsdWUgfHwgJyc7XG4gICAgICAgIH1cbiAgICB9KTtcbiAgICByZXR1cm4gbztcbn07ICJdfQ==
