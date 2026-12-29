import { memo, useState } from 'react';
import { getServiceTypeLabel } from '../constants/serviceTypes';
import Modal from './Modal';

const SERVICE_DETAILS = {
  TYRE_CHANGE: {
    description: 'Quick tyre replacement and puncture repair for safe driving.',
    phone: '+20 100 555 0101',
    price: 'From EGP 200',
    tone: 'green',
  },
  OIL_CHANGE: {
    description: 'Engine oil replacement to keep your vehicle running smoothly.',
    phone: '+20 100 555 0102',
    price: 'From EGP 300',
    tone: 'blue',
  },
  CAR_WASH: {
    description: 'Exterior wash, detailing, and interior refresh service.',
    phone: '+20 100 555 0103',
    price: 'From EGP 150',
    tone: 'purple',
  },
  TOW_SERVICE: {
    description: 'Reliable roadside towing and vehicle recovery assistance.',
    phone: '+20 100 555 0104',
    price: 'From EGP 450',
    tone: 'orange',
  },
  BATTERY_REPLACEMENT: {
    description: 'Battery diagnostics and replacement for power issues.',
    phone: '+20 100 555 0105',
    price: 'From EGP 250',
    tone: 'orange',
  },
  BRAKE_SERVICE: {
    description: 'Brake inspection, pad replacement, and safe stopping checks.',
    phone: '+20 100 555 0106',
    price: 'From EGP 350',
    tone: 'red',
  },
  ENGINE_DIAGNOSTICS: {
    description: 'Advanced engine checks to find faults and performance issues.',
    phone: '+20 100 555 0107',
    price: 'From EGP 400',
    tone: 'blue',
  },
  AC_SERVICE: {
    description: 'Air-conditioning inspection and cooling system repair.',
    phone: '+20 100 555 0108',
    price: 'From EGP 400',
    tone: 'cyan',
  },
  CAR_ELECTRICAL: {
    description: 'Electrical diagnostics and repairs for the vehicle system.',
    phone: '+20 100 555 0109',
    price: 'From EGP 320',
    tone: 'orange',
  },
  FUEL_DELIVERY: {
    description: 'Emergency fuel delivery to get you moving again fast.',
    phone: '+20 100 555 0110',
    price: 'From EGP 120',
    tone: 'cyan',
  },
};

function ServiceTypeIcon({ type }) {
  if (type === 'CAR_WASH') {
    return (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 14s1-7 8-7 8 7 8 7" />
        <path d="M7 14v2M12 14v3M17 14v2" />
      </svg>
    );
  }
  if (type === 'TYRE_CHANGE') {
    return (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  if (type === 'OIL_CHANGE') {
    return (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M8 3h8l1 5H7l1-5z" />
        <path d="M7 8h10v10a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V8z" />
      </svg>
    );
  }
  if (type === 'BATTERY_REPLACEMENT' || type === 'CAR_ELECTRICAL') {
    return (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="7" width="16" height="12" rx="2" />
        <path d="M8 7V5M16 7V5M11 12h2M12 11v2" />
      </svg>
    );
  }
  if (type === 'BRAKE_SERVICE') {
    return (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </svg>
    );
  }
  if (type === 'AC_SERVICE') {
    return (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18M4.5 7.5l15 9M4.5 16.5l15-9" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 13l2-5h14l2 5" />
      <path d="M5 16h14" />
      <circle cx="7.5" cy="16.5" r="1.5" />
      <circle cx="16.5" cy="16.5" r="1.5" />
    </svg>
  );
}

const ServiceCard = memo(function ServiceCard({ service }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!service) {
    return null;
  }

  const detail = SERVICE_DETAILS[service.service_type] || {
    description: 'Professional vehicle service for your maintenance and repair needs.',
    phone: '+20 100 555 0100',
  };

  const phoneValue = service.phone || detail.phone;

  return (
    <>
      <article
        className="service-card"
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label={`View details for ${service.service_name}`}
        onClick={() => setIsOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <div className={`service-card__icon service-card__icon--${detail.tone || 'blue'}`} aria-hidden="true">
          <ServiceTypeIcon type={service.service_type} />
        </div>
        <h3>{service.service_name}</h3>
        <p className="service-card__price">{detail.price || 'Request a quote'}</p>
        <span className={`status ${service.availability ? 'available' : 'unavailable'}`}>
          {service.availability ? 'Available' : 'Unavailable'}
        </span>
      </article>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={service.service_name}>
        <div className="service-modal__body">
          <p>
            <strong>Service type:</strong> {getServiceTypeLabel(service.service_type)}
          </p>
          <p>
            <strong>Availability:</strong>{' '}
            <span className={`status ${service.availability ? 'available' : 'unavailable'}`}>
              {service.availability ? 'Available' : 'Unavailable'}
            </span>
          </p>
          <p>
            <strong>Description:</strong> {service.description || detail.description}
          </p>
          <p>
            <strong>Phone:</strong>{' '}
            <a href={`tel:${phoneValue.replace(/\s+/g, '')}`}>{phoneValue}</a>
          </p>
          <p>
            <strong>Location:</strong> {service.location}
          </p>
        </div>
      </Modal>
    </>
  );
});

export default ServiceCard;
