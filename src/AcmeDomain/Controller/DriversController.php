<?php
declare(strict_types=1);
namespace App\AcmeDomain\Controller;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
class DriversController extends AbstractController
{
    #[Route('/drivers', name: 'drivers', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('AcmeDomain/drivers/index.html.twig');
    }
}
